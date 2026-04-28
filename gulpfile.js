const { dest, parallel, series, src, watch } = require("gulp");
const browserSync = require("browser-sync").create();
const { rmSync } = require("node:fs");

const paths = {
  html: "index.html",
  styles: "style.css",
  scripts: "script.js",
  assets: "assets/**/*",
  dist: "dist",
};

function clean(done) {
  rmSync(paths.dist, { recursive: true, force: true });
  done();
}

function html() {
  return src(paths.html).pipe(dest(paths.dist)).pipe(browserSync.stream());
}

function styles() {
  return src(paths.styles).pipe(dest(paths.dist)).pipe(browserSync.stream());
}

function scripts() {
  return src(paths.scripts).pipe(dest(paths.dist)).pipe(browserSync.stream());
}

function assets() {
  return src(paths.assets, { encoding: false }).pipe(dest(`${paths.dist}/assets`));
}

function serve() {
  browserSync.init({
    server: paths.dist,
    notify: false,
    open: false,
  });

  watch(paths.html, html);
  watch(paths.styles, styles);
  watch(paths.scripts, scripts);
  watch(paths.assets, series(assets, reload));
}

function reload(done) {
  browserSync.reload();
  done();
}

const build = series(clean, parallel(html, styles, scripts, assets));

exports.clean = clean;
exports.html = html;
exports.styles = styles;
exports.scripts = scripts;
exports.assets = assets;
exports.build = build;
exports.default = series(build, serve);
