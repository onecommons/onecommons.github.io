# dev-only configuration, see https://forestry.io/blog/how-i-reduced-my-jekyll-build-time-by-61/
bundle install --gemfile=Gemfile.dev
bundle exec --gemfile=Gemfile.dev jekyll serve -t -P 4001 --incremental
