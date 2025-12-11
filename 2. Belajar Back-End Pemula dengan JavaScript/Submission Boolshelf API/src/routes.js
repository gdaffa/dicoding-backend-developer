import {
   httpGetBook,
   httpAddBook,
   httpEditBook,
   httpDeleteBook
} from './handler.js';

// for documentation purpose
// eslint-disable-next-line no-unused-vars
import Hapi from "@hapi/hapi";

// =============================================================================

const routes = {
   '/books' : {
      '{id}' : {
         _GET    : httpGetBook,
         _PUT    : httpEditBook,
         _DELETE : httpDeleteBook,
      },
      _GET  : httpGetBook,
      _POST : httpAddBook
   }
};

/**
 * @type {Hapi.ServerRoute[]}
 */
const hapiRoutes = [];

// =============================================================================

/**
 * Route parser for object like `{'/path': {'_METHOD': func}}` to
 * `{path: '/path', method: 'METHOD', handler: func}` type.
 *
 * This used for parse `routes` constant and push the parsed route to
 * `hapiRoutes` that both defined in `routes.js` file.
 *
 * @param {object} routes
 */
function parseRoutes(routes) {
   for (let path in routes) {
      let routesChild = routes[path];

      for (let method in routesChild) {
         // if `method` is not a method, create a new route to `base_path/path`
         if (method[0] != '_') {
            let newRoutes = {};
            newRoutes[`${path}/${method}`] = routesChild[method];
            parseRoutes(newRoutes);
            continue;
         }

         // if it is, parse into `Hapi.ServerRoute` type and add to hapiRoutes
         path = path[0] != '/' ? `/${path}` : path;
         let route = {
            method  : method.slice(1),
            path    : path,
            handler : routesChild[method]
         }
         hapiRoutes.push(route);
      }
   }
}

// =============================================================================

parseRoutes(routes);

// =============================================================================

export default hapiRoutes;