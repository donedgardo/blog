// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'

// Alternatively you can use CommonJS syntax:
// require('./commands')

// gatsby-plugin-offline registers a service worker. Once it takes control of
// the origin, the next cy.visit in the run fails with "Blocked a frame ... from
// accessing a cross-origin frame". How soon it takes control depends on how
// fast it precaches the site, so the failure is intermittent. Every page
// therefore loads without service worker support. This must cover every visit
// in every spec: one visit that registers the worker breaks the specs after it.
Cypress.on("window:before:load", win => {
  delete win.navigator.__proto__.serviceWorker
})
