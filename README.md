# ConectaVerde Angular

Proyecto academico de Desarrollo de Software Web Frontend. Esta version migra el sitio estatico de ConectaVerde a Angular CLI usando componentes, rutas, plantillas HTML, TypeScript, Sass y Bootstrap.

## Descripcion

ConectaVerde es una propuesta web que facilita el reciclaje urbano conectando hogares y pequenos negocios con puntos verdes y recolectores aliados. La plataforma presenta informacion clara sobre separacion de residuos, rutas de recoleccion y beneficios ambientales.

## Elementos solicitados en la actividad

- Pagina de inicio implementada en `HomeComponent`.
- Pagina de contactos implementada en `ContactComponent`.
- Componentes reutilizables para encabezado y pie de pagina.
- Enrutamiento con `AppRoutingModule`.
- Plantillas Angular con directivas como `*ngFor`, `*ngIf`, `routerLink` y `ngModel`.
- Estilos Sass globales y Bootstrap 5.

## Estructura principal

```text
src/app/app-routing.module.ts
src/app/app.module.ts
src/app/components/header/header.component.*
src/app/components/footer/footer.component.*
src/app/pages/home/home.component.*
src/app/pages/contact/contact.component.*
src/styles.scss
```

## Como ejecutar

```bash
npm install
npm start
```

Luego abrir:

```text
http://localhost:4200
```

## Comandos sugeridos para Bitbucket

```bash
git init
git add .
git commit -m "Migracion de ConectaVerde a Angular"
git branch -M main
git remote add origin URL_DEL_REPOSITORIO
git push -u origin main
```

## Autor

Santiago Narvaez- David Felipe Santafe- Maria Fernanda Arcila

Programa: Ingenieria de Software

Curso: Desarrollo de Software Web Frontend
