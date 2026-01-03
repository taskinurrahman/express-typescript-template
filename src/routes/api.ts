import {Router} from 'express';
import UserController from '../controllers/user.controller.ts';
const router = Router();
// import {apiResourceRoute} from '../utils/resourceRoute.js';
// import UserController from "../controllers/user.controller.ts";
// ==================== General Routes ====================

router.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'API is healthy',
        timestamp: new Date().toISOString()
    });
});


// ==================== Auth Routes ====================

// router.post('/auth/register', AuthController.register);
// router.post('/auth/login', AuthController.login);
// router.post('/auth/logout', AuthController.logout);

// ==================== User Routes ====================

// Custom routes WITHOUT :id parameter (must come BEFORE resource routes)
// router.get('/users/profile', UserController.profile);

// Resource routes - automatic CRUD (GET, POST, PUT, DELETE)
router.get('/users',UserController.getAllUsers);
// router.post('/users', UserController.createUser);

// Custom routes WITH :id parameter (must come AFTER resource routes)
// router.post('/users/:id/change-password', UserController.changePassword);
// router.get('/users/:id/orders', UserController.getUserOrders);
// router.post('/users/:id/activate', UserController.activate);
// router.post('/users/:id/deactivate', UserController.deactivate);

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

