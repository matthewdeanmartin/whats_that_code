# Changelog
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]
### Changed
- On Python 3.15, parser-based detection is installed by default, and matching uses the faster re2 engine except on macOS.

## [0.4.0] - 2026-12-25
### Added
- Python 3.15 support.

### Changed
- Requires Python 3.11 or newer; Python 3.10 is no longer supported.

### Fixed
- Parser-based detection works again with tree-sitter-language-pack 2. It was silently turned off, which made detection less accurate.

## [0.3.1] - 2026-07-05
### Fixed
- Correctly detect dotenv examples, Makefiles and Make shebangs, Dockerfiles, MDX files, and `.dockerignore` files.

## [0.3.0] - 2026-05-31
### Changed
- Native code libraries for checking if code parses to a particular language
- Performance tuning for regex
- Accuracy improved from as bad as 15% to as good as 40%.

## [0.2.0] - 2023-05-28
### Changed
- Various maintenance tasks

## [0.1.11] - 2021-02-21
### Added
- Python 3.11 support

### Changed
- Improve extension parsing

## [0.1.10] - 2021-01-23
### Fixed
- Performance bug

## [0.1.7] - 2021-01-23
### Changed
- Give better algorithms more votes
- Handle dumb voters

## [0.1.6] - 2021-01-19
### Fixed
- Wrong argument

## [0.1.4] - 2021-01-17
### Added
- Popularity adjustment

## [0.1.0] - 2021-01-17
### Added
- Forked from so_pip
- Bringing this into existence as its own thing.

[0.4.0]: https://github.com/matthewdeanmartin/whats_that_code/releases/tag/v0.4.0
[0.2.0]: https://github.com/matthewdeanmartin/whats_that_code/compare/v0.1.11...v0.2.0
[0.1.11]: https://github.com/matthewdeanmartin/whats_that_code/compare/v0.1.10...v0.1.11
[0.1.10]: https://github.com/matthewdeanmartin/whats_that_code/compare/v0.1.7...v0.1.10
[0.1.7]: https://github.com/matthewdeanmartin/whats_that_code/compare/v0.1.6...v0.1.7
[0.1.6]: https://github.com/matthewdeanmartin/whats_that_code/compare/v0.1.4...v0.1.6
[0.1.4]: https://github.com/matthewdeanmartin/whats_that_code/releases/tag/v0.1.4
