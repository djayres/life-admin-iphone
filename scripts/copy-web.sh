#!/bin/bash
# Copies a snapshot of the Life Admin web app into www/ for the iPhone build.
# The iPhone app only changes when this is run on purpose; the website is never touched from here.
set -e
SRC="${1:-../life-admin-app/docs}"
rm -rf www && mkdir -p www
(cd "$SRC" && tar cf - --exclude=CNAME --exclude=.nojekyll --exclude="version-*" .) | tar xf - -C www
# mark the bundled copy so iPhone-only code can switch on
sed -i 's#<head>#<head>\n<script>window.LA_IPHONE=1;</script>#' www/index.html
date -u +"%Y-%m-%d %H:%M UTC" > www/.copied-at
echo "Copied web app from $SRC into www/ ($(du -sh www | cut -f1))"
