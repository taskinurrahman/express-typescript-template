import { Request, Response, NextFunction } from 'express';

export class UserController {
  // ==================== Resource Methods (CRUD) ====================
  
  /**
   * GET /api/users
   * Get all users
   */
  static index = async (req: Request, res: Response, next: NextFunction) => {
    try {
      // TODO: Get users from database
      const users = [
        { id: 1, name: 'John Doe', email: 'john@example.com' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
      ];

      res.json({
        success: true,
        message: 'Users retrieved successfully',
        data: users
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * GET /api/users/:id
   * Get single user by ID
   */
  static show = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      
      // TODO: Get user from database
      const user = { 
        id, 
        name: 'John Doe', 
        email: 'john@example.com',
        createdAt: new Date()
      };

      res.json({
        success: true,
        message: 'User retrieved successfully',
        data: user
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * POST /api/users
   * Create new user
   */
  static store = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, email, password } = req.body;
      
      // TODO: Validate and save user to database
      const newUser = {
        id: Date.now(),
        name,
        email,
        createdAt: new Date()
      };

      res.status(201).json({
        success: true,
        message: 'User created successfully',
        data: newUser
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * PUT /api/users/:id
   * Update user by ID
   */
  static update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const { name, email } = req.body;
      
      // TODO: Update user in database
      const updatedUser = {
        id,
        name,
        email,
        updatedAt: new Date()
      };

      res.json({
        success: true,
        message: 'User updated successfully',
        data: updatedUser
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * DELETE /api/users/:id
   * Delete user by ID
   */
  static destroy = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      
      // TODO: Delete user from database
      
      res.json({
        success: true,
        message: `User ${id} deleted successfully`
      });
    } catch (error) {
      next(error);
    }
  };

  // ==================== Custom Methods ====================
  
  /**
   * GET /api/users/profile
   * Get current logged-in user profile
   */
  static profile = async (req: Request, res: Response, next: NextFunction) => {
    try {
      // TODO: Get current user from req.user (after auth middleware)
      const currentUser = {
        id: 1,
        name: 'Current User',
        email: 'current@example.com',
        role: 'user'
      };

      res.json({
        success: true,
        message: 'Profile retrieved successfully',
        data: currentUser
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * POST /api/users/:id/change-password
   * Change user password
   */
  static changePassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const { oldPassword, newPassword } = req.body;
      
      // TODO: Validate old password and update to new password
      
      res.json({
        success: true,
        message: `Password changed successfully for user ${id}`
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * GET /api/users/:id/orders
   * Get all orders for a specific user
   */
  static getUserOrders = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      
      // TODO: Get user orders from database
      const orders = [
        { id: 1, userId: id, product: 'Laptop', total: 1200 },
        { id: 2, userId: id, product: 'Mouse', total: 25 }
      ];

      res.json({
        success: true,
        message: `Orders retrieved for user ${id}`,
        data: orders
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * POST /api/users/:id/activate
   * Activate user account
   */
  static activate = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      
      // TODO: Activate user in database
      
      res.json({
        success: true,
        message: `User ${id} activated successfully`
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * POST /api/users/:id/deactivate
   * Deactivate user account
   */
  static deactivate = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      
      // TODO: Deactivate user in database
      
      res.json({
        success: true,
        message: `User ${id} deactivated successfully`
      });
    } catch (error) {
      next(error);
    }
  };
}