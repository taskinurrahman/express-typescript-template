import { Router } from 'express';
import { UserController } from '../controllers/user.controller.js';
const router = Router();
import { apiResourceRoute } from '../utils/resourceRoute.js';
// ==================== General Routes ====================

router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'API is healthy',
    timestamp: new Date().toISOString()
  });
});

router.get('/info', (req, res) => {
  res.json({
    success: true,
    data: {
      name: 'Express TypeScript Template',
      version: '1.0.0',
      description: 'Express + TypeScript + TypeORM + JWT Authentication'
    }
  });
});

// ==================== Auth Routes ====================

// router.post('/auth/register', AuthController.register);
// router.post('/auth/login', AuthController.login);
// router.post('/auth/logout', AuthController.logout);

// ==================== User Routes ====================

// Custom routes WITHOUT :id parameter (must come BEFORE resource routes)
router.get('/users/profile', UserController.profile);

// Resource routes - automatic CRUD (GET, POST, PUT, DELETE)
apiResourceRoute(router, '/users', UserController);

// Custom routes WITH :id parameter (must come AFTER resource routes)
router.post('/users/:id/change-password', UserController.changePassword);
router.get('/users/:id/orders', UserController.getUserOrders);
router.post('/users/:id/activate', UserController.activate);
router.post('/users/:id/deactivate', UserController.deactivate);

// ==================== Future Resources ====================

// Example: Posts resource (when you create PostController)
// apiResourceRoute(router, '/posts', PostController);

// Example: Comments resource with auth middleware
// apiResourceRoute(router, '/comments', CommentController, {
//   middleware: [authMiddleware]
// });

// Example: Admin users (read-only)
// apiResourceRoute(router, '/admin/users', AdminUserController, {
//   only: ['index', 'show']
// });

export default router;

