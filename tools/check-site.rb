require 'nokogiri'
require 'json'
require 'jekyll'
require 'yaml'
require 'date'
require_relative '../_plugins/curated-sources'
require_relative '../_plugins/submission-endpoint'

site_dir = ARGV.fetch(0, '_site')
required_pages = %w[index.html submit/index.html about/index.html tags/index.html archives/index.html sources/index.html]
required_pages.each do |path|
  raise "Missing page: #{path}" unless File.file?(File.join(site_dir, path))
end

css = File.read(File.join(site_dir, 'assets/css/jekyll-theme-chirpy.css'))
%w[.d-flex .row .col- #sidebar #panel-wrapper].each do |selector|
  raise "Missing production CSS: #{selector}" unless css.include?(selector)
end

# Font Awesome ist auf die benutzten Symbole gekuerzt (tools/subset-fontawesome.py): jede fa-Klasse im Build braucht eine Regel im CSS
fa_css = File.read(File.join(site_dir, 'assets/lib/fontawesome-free/css/all.min.css'))
fa_missing = Dir.glob(File.join(site_dir, '**/*.html')).flat_map do |html_path|
  File.read(html_path).scan(/class="([^"]*)"/).flatten.flat_map { |value| value.scan(/(?<![\w-])fa-[a-z0-9]+(?:-[a-z0-9]+)*/) }
end.uniq.reject { |name| fa_css.include?(".#{name}") }
raise "Font Awesome classes without CSS rule (run tools/subset-fontawesome.py): #{fa_missing.join(', ')}" unless fa_missing.empty?

# Site FAQ page (_tabs/faq.md): the visible block div.page-faq and the FAQPage JSON-LD both come from
# page.faq_sections (_includes/page-faq-jsonld.html). Unlike post FAQs there is no fixed count and no word cap.
site_faq_path = File.join(site_dir, 'faq/index.html')
if File.file?(site_faq_path)
  site_faq = Nokogiri::HTML(File.read(site_faq_path))
  site_faq_pages = site_faq.css('script[type="application/ld+json"]').map { |node| JSON.parse(node.text) }.select { |data| data.is_a?(Hash) && data['@type'] == 'FAQPage' }
  site_faq_blocks = site_faq.css('div.page-faq')
  raise 'Site FAQ: expected exactly one FAQPage block and one div.page-faq' unless site_faq_pages.size == 1 && site_faq_blocks.size == 1
  squish = ->(text) { text.to_s.split.join(' ') }
  site_faq_entities = site_faq_pages.first['mainEntity']
  site_faq_questions = site_faq_blocks.first.css('h3').map { |node| squish.(node.text) }
  site_faq_answers = site_faq_blocks.first.css('p').map { |node| squish.(node.text) }
  raise 'Site FAQ: FAQPage has no questions' unless site_faq_entities.is_a?(Array) && !site_faq_entities.empty?
  raise 'Site FAQ: every question needs exactly one answer paragraph' unless site_faq_questions.size == site_faq_answers.size
  raise 'Site FAQ: FAQPage questions differ from the visible text' unless site_faq_entities.map { |entity| squish.(entity['name']) } == site_faq_questions
  raise 'Site FAQ: FAQPage answers differ from the visible text' unless site_faq_entities.map { |entity| squish.(entity.dig('acceptedAnswer', 'text')) } == site_faq_answers
  raise 'Site FAQ: FAQPage language differs from the page language' unless site_faq_pages.first['inLanguage'] == site_faq.at_css('html')['lang']
end

pages = required_pages + Dir.glob(File.join(site_dir, '**/posts/*/index.html')).map { |path| path.delete_prefix("#{site_dir}/") }
pages.each do |path|
  document = Nokogiri::HTML(File.read(File.join(site_dir, path)))
  title = document.at_css('title')&.text.to_s.strip
  raise "Empty page title: #{path}" if title.empty? || title.start_with?('|')
  # Bild-Varianten (srcset, tools/hero_webp.py): jede lokale Datei aus dem srcset muss im Build liegen.
  # Externe und absolute URLs werden nicht als lokale Pfade geprueft, seitenrelative Pfade gegen die Seite aufgeloest.
  document.css('img[srcset], link[imagesrcset]').each do |node|
    (node['srcset'] || node['imagesrcset']).split(',').map { |candidate| candidate.strip.split(/\s+/).first }.compact.each do |src|
      next if src.empty? || src.match?(%r{\A([a-z][a-z0-9+.-]*:|//)}i)
      local = src.sub(/[?#].*\z/, '')
      target = local.start_with?('/') ? local.delete_prefix('/') : File.join(File.dirname(path), local)
      raise "Missing image file from srcset: #{src} (#{path})" unless File.file?(File.join(site_dir, target))
    end
  end
  ids = document.css('[id]').map { |node| node['id'] }
  raise "Duplicate IDs: #{path}" unless ids.uniq == ids
  canonical = document.at_css('link[rel="canonical"]')
  raise "Missing canonical: #{path}" unless canonical && canonical['href'].start_with?('https://powerplatformdaily.com/')
  raise "Missing description: #{path}" unless document.at_css('meta[name="description"]')
  schema = document.css('script[type="application/ld+json"]')
  raise "Missing structured data: #{path}" if schema.empty?
  parsed_schema = schema.map { |node| JSON.parse(node.text) }
  # FAQ: the visible block and the FAQPage markup come from the same include. Pages without a faq are unaffected.
  faq_pages = parsed_schema.flat_map { |data| data.is_a?(Hash) && data['@graph'].is_a?(Array) ? data['@graph'] : [data] }.select { |data| data.is_a?(Hash) && data['@type'] == 'FAQPage' }
  faq_blocks = document.css('section.post-faq')
  raise "More than one FAQPage block: #{path}" if faq_pages.size > 1
  raise "More than one visible FAQ block: #{path}" if faq_blocks.size > 1
  raise "FAQPage markup without a visible FAQ block: #{path}" if faq_pages.size == 1 && faq_blocks.empty?
  raise "Visible FAQ block without FAQPage markup: #{path}" if faq_pages.empty? && !faq_blocks.empty?
  if faq_pages.size == 1
    visible_questions = faq_blocks.first.css('h3').map { |node| node.text.strip }
    visible_answers = faq_blocks.first.css('p').map { |node| node.text.strip }
    entities = faq_pages.first['mainEntity']
    raise "FAQPage must list exactly 3 questions: #{path}" unless entities.is_a?(Array) && entities.size == 3
    raise "FAQ must show exactly 3 questions and answers: #{path}" unless visible_questions.size == 3 && visible_answers.size == 3
    raise "FAQPage questions differ from the visible text: #{path}" unless entities.map { |entity| entity['name'].to_s.strip } == visible_questions
    raise "FAQPage answers differ from the visible text: #{path}" unless entities.map { |entity| entity.dig('acceptedAnswer', 'text').to_s.strip } == visible_answers
    raise "FAQPage language differs from the page language: #{path}" unless faq_pages.first['inLanguage'] == document.at_css('html')['lang']
  end
  raise "Starter placeholder: #{path}" if document.to_html.match?(/twitter_username|example@domain\.com|Add Markdown syntax content/)
  raise "Missing Sources navigation: #{path}" unless document.at_css('#sidebar nav a[href="/sources/"]')
  raise "Categories still in navigation: #{path}" if document.at_css('#sidebar nav a[href="/categories/"]')
  if document.at_css('[data-curated-entry]')
    original = document.at_css('a.original-link')
    raise "Missing direct original link: #{path}" unless original && !original['href'].to_s.empty?
    raise "Source must be external: #{path}" if original['href'].start_with?('https://powerplatformdaily.com/')
    raise "Missing TL;DR: #{path}" unless document.css('h2').any? { |node| node.text.include?('TL;DR') }
    contributor = document.at_css('.contributor-credit')
    if contributor
      raise "Invalid LinkedIn credit: #{path}" unless contributor['href'].match?(%r{\Ahttps://(?:www\.)?linkedin\.com/in/[^\s]+\z})
      raise "Contributor link must be marked ugc: #{path}" unless contributor['rel'].to_s.split.include?('ugc')
    end
  end
  video = document.at_css('.source-video-embed iframe')
  if video
    raise "Video embed must use the privacy-enhanced domain: #{path}" unless video['src'].to_s.start_with?('https://www.youtube-nocookie.com/embed/')
    raise "Video embed missing an accessible title: #{path}" if video['title'].to_s.strip.empty?
    raise "Video embed must lazy-load: #{path}" unless video['loading'] == 'lazy'
  end
end

home = Nokogiri::HTML(File.read(File.join(site_dir, 'index.html')))
raise 'Missing home section: #sidebar' unless home.at_css('#sidebar')
has_posts = pages.size > required_pages.size
if has_posts
  raise 'Missing home section: #access-lastmod' unless home.at_css('#access-lastmod')
  raise 'Missing home section: #panel-wrapper .post-tag' unless home.at_css('#panel-wrapper .post-tag')
end

submit = Nokogiri::HTML(File.read(File.join(site_dir, 'submit/index.html')))
raise 'Expected one submission form' unless submit.css('form').size == 1
required_fields = submit.css('form [required]').map { |node| node['name'] }
raise 'Only the content URL should be required' unless required_fields == ['content_url']
raise 'LinkedIn field missing' unless submit.at_css('input[name="submitter_linkedin"][type="url"]')
consent = submit.at_css('input[name="publish_credit"]')
raise 'Public credit must be opt-in' unless consent && !consent.key?('checked') && !consent.key?('required')
raise 'Unnecessary email collection' if submit.at_css('input[type="email"]')
if submit.at_css('form')['action'].to_s.strip.empty?
  raise 'Unconfigured submission must be disabled' unless submit.at_css('button[type="submit"][disabled]')
end
raise 'False submission confirmation' if submit.text.include?('Your suggestion has been received')
raise 'Missing JSON submission handler' unless submit.at_css('script[src="/assets/js/submission.js"][defer]')
raise 'Missing submission honeypot' unless submit.at_css('input[name="website"][tabindex="-1"]')
turnstile_key = submit.at_css('form')['data-turnstile-sitekey'].to_s
raise 'Invalid Turnstile site key' unless GovernanceSubmission.turnstile_sitekey?(turnstile_key)
raise 'Turnstile widget missing' if !turnstile_key.empty? && !submit.at_css('form [data-turnstile-widget]')
raise 'Turnstile widget without site key' if turnstile_key.empty? && submit.at_css('[data-turnstile-widget]')
['', 'https://intake.example.org/submissions'].each do |endpoint|
  raise 'Public proxy rejected' unless GovernanceSubmission.public_endpoint?(endpoint)
end
['http://intake.example.org/', 'https://intake.example.org/?sig=example', 'https://user:example@intake.example.org/', 'https://tenant.logic.azure.com/workflows/example', 'https://env.api.powerplatform.com/automate/flows/example'].each do |endpoint|
  raise 'Unsafe submission endpoint accepted' if GovernanceSubmission.public_endpoint?(endpoint)
end
direct_endpoint = 'https://env.environment.api.powerplatform.com/powerautomate/automations/direct/cu/26/workflows/0123456789abcdef0123456789abcdef/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=nonsecret-test-value-only'
raise 'Direct callback accepted without approval' if GovernanceSubmission.public_endpoint?(direct_endpoint)
raise 'Approved direct callback rejected' unless GovernanceSubmission.public_endpoint?(direct_endpoint, direct_webhook: true)
raise 'Duplicate signature accepted' if GovernanceSubmission.public_endpoint?(direct_endpoint + '&sig=duplicate', direct_webhook: true)
raise 'Rendered endpoint is invalid' unless GovernanceSubmission.public_endpoint?(submit.at_css('form')['action'].to_s, direct_webhook: submit.at_css('form')['data-direct-webhook'] == 'true')

sources = Nokogiri::HTML(File.read(File.join(site_dir, 'sources/index.html')))
domains = sources.css('[data-source-domain]').map { |node| node['data-source-domain'] }
raise 'Duplicate source domains' unless domains.uniq == domains

test_post = Struct.new(:data, :url, :date, :publishable) do
  def write?
    publishable
  end
end
samples = [
  ['https://WWW.PowerPlatformTip.com/article/one?ref=test#top', '/one/', true],
  ['http://powerplatformtip.com/article/two', '/two/', true],
  ['https://blog.example.org/article', '/three/', true],
  ['https://hidden.example.org/article', '/hidden/', false],
  ['javascript:alert(1)', '/invalid/', true],
  ['https://user:password@example.org/article', '/credentials/', true],
  ['not a URL', '/malformed/', true],
  [nil, '/original/', true]
].map do |url, path, publishable|
  test_post.new({ 'source_url' => url, 'title' => 'Example' }, path, Time.utc(2026, 9, 18), publishable)
end
groups = GovernanceSources.collect(samples)
raise 'Source URL normalization failed' unless groups.map { |group| group['domain'] } == %w[blog.example.org powerplatformtip.com]
raise 'Source grouping failed' unless groups.last['posts'].size == 2
raise 'HTTPS source origin lost' unless groups.last['url'] == 'https://www.powerplatformtip.com/'

attribution = Liquid::Template.parse(File.read('_includes/curated-attribution.html'))
[true, false, nil, 'false', 'true'].each do |permission|
  rendered = attribution.render!({ 'include' => { 'placement' => 'top' }, 'page' => {
    'source_url' => 'https://example.org/article', 'source_site_url' => 'https://example.org/', 'source_name' => 'Example',
    'submitted_by' => {
      'name' => 'Contributor <test>',
      'linkedin' => 'https://www.linkedin.com/in/example/',
      'publish_credit' => permission,
    },
  } })
  credit = Nokogiri::HTML.fragment(rendered).at_css('.contributor-credit')
  raise 'Credit leaked without explicit permission' unless !credit.nil? == (permission == true)
  raise 'Credit name must be escaped' if credit && credit.at_css('test')
end

Dir.glob('_posts/*.md').each do |path|
  frontmatter = File.read(path).match(/\A---\s*\n(.*?)\n---/m)
  next unless frontmatter

  data = YAML.safe_load(frontmatter[1], permitted_classes: [Date, Time])
  credit = data['submitted_by']
  next unless credit

  raise "Unapproved personal data in public source: #{path}" unless credit['publish_credit'] == true
  raise "Non-public contributor fields in source: #{path}" unless (credit.keys - %w[name linkedin publish_credit]).empty?
end

raise 'Internal architecture published' unless Dir.glob(File.join(site_dir, '*architektur*')).empty?
raise 'Internal README published' if File.exist?(File.join(site_dir, 'README_CUSTOM.md'))
raise 'Missing sitemap' unless File.file?(File.join(site_dir, 'sitemap.xml'))
raise 'Missing robots.txt' unless File.file?(File.join(site_dir, 'robots.txt'))
puts "Site checks passed: #{pages.size} pages, production CSS, form, metadata and private-document exclusions."