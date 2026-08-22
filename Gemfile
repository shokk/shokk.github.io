source "https://rubygems.org"

# Plain Jekyll (not the `github-pages` meta-gem) so local builds work against
# a modern Ruby. GitHub Pages itself still builds this repo server-side with
# its own pinned Jekyll version; the plugins below (jekyll-feed,
# jekyll-sitemap, jekyll-seo-tag) are all on GitHub Pages' supported plugin
# allowlist, so behavior matches in both places.
gem "jekyll", "~> 4.3"

group :jekyll_plugins do
  gem "jekyll-feed"
  gem "jekyll-sitemap"
  gem "jekyll-seo-tag"
end

# Windows/JRuby compatibility shims (harmless on other platforms).
platforms :mingw, :x64_mingw, :mswin, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end

gem "wdm", "~> 0.1.1", :platforms => [:mingw, :x64_mingw, :mswin]

# Ruby >= 3.4 unbundled these from stdlib; Jekyll's dependency chain still
# expects them present.
gem "csv"
gem "base64"
gem "logger"
