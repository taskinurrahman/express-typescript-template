import { Router, RequestHandler } from 'express';

interface ResourceController {
  index?: RequestHandler;    // GET /resource
  show?: RequestHandler;     // GET /resource/:id
  store?: RequestHandler;    // POST /resource
  update?: RequestHandler;   // PUT /resource/:id
  destroy?: RequestHandler;  // DELETE /resource/:id
}

interface ResourceOptions {
  only?: Array<'index' | 'show' | 'store' | 'update' | 'destroy'>;
  except?: Array<'index' | 'show' | 'store' | 'update' | 'destroy'>;
  middleware?: RequestHandler[];
}

export const resource = (
  controller: ResourceController,
  options?: ResourceOptions
): Router => {
  const router = Router();
  const { only, except, middleware = [] } = options || {};

  const shouldInclude = (action: keyof ResourceController): boolean => {
    if (only && !only.includes(action)) return false;
    if (except && except.includes(action)) return false;
    return true;
  };

  // GET /resource - List all
  if (shouldInclude('index') && controller.index) {
    router.get('/', ...middleware, controller.index);
  }

  // GET /resource/:id - Get single
  if (shouldInclude('show') && controller.show) {
    router.get('/:id', ...middleware, controller.show);
  }

  // POST /resource - Create new
  if (shouldInclude('store') && controller.store) {
    router.post('/', ...middleware, controller.store);
  }

  // PUT /resource/:id - Update
  if (shouldInclude('update') && controller.update) {
    router.put('/:id', ...middleware, controller.update);
  }

  // DELETE /resource/:id - Delete
  if (shouldInclude('destroy') && controller.destroy) {
    router.delete('/:id', ...middleware, controller.destroy);
  }

  return router;
};

/**
 * API Resource Route Helper
 * Registers a resource controller to a router with a given path
 * 
 * @param router - Express Router instance
 * @param path - API path (e.g., '/users', '/posts')
 * @param controller - Controller with CRUD methods
 * @param options - Configuration options
 */
export const apiResourceRoute = (
    router: Router,
    path: string,
    controller: ResourceController,
    options?: ResourceOptions
): void => {
  router.use(path, resource(controller, options));
};