This fork is maintained at [stherrienaspnet/angular-datatables](https://github.com/stherrienaspnet/angular-datatables).

# Angular DataTables

![build](https://github.com/stherrienaspnet/angular-datatables/actions/workflows/build.yml/badge.svg)
[![npm](https://img.shields.io/npm/v/%40stherrienaspnet%2Fangular-datatables.svg)][npm-link]
[![npm](https://img.shields.io/npm/dm/%40stherrienaspnet%2Fangular-datatables.svg)][npm-link]

> [Angular](https://angular.io/) + [DataTables](https://datatables.net/)

# Documentation

Please check the [online documentation](http://l-lin.github.io/angular-datatables/)

# Versioning

The major version of the package (using [Semantic Versioning](http://semver.org/)) is synchronized
with the major version of Angular. Use `@stherrienaspnet/angular-datatables` 20.x with Angular 20
or 21.x with Angular 21.

# Migrating from `angular-datatables` 19

Keep the existing `DataTablesModule` and directive usage. Update the dependency and change the
package name in TypeScript imports:

```bash
# For Angular 20
npm install @stherrienaspnet/angular-datatables@^20.0.0

# For Angular 21 instead
npm install @stherrienaspnet/angular-datatables@^21.0.0
```

```typescript
import { DataTablesModule } from '@stherrienaspnet/angular-datatables';
```

The types `ADTSettings`, `ADTColumns`, `ADTTemplateRef` and `ADTTemplateRefContext` are exported from
the package entry point. If you previously imported them from the internal
`angular-datatables/src/models/settings` path, import them from the package root instead:

```typescript
import { ADTSettings, ADTColumns } from '@stherrienaspnet/angular-datatables';
```

# Getting involved

Check the [developer guide](DEVELOPER.md)

# LICENSE

[MIT](LICENSE)

[npm-link]: https://www.npmjs.com/package/@stherrienaspnet/angular-datatables

