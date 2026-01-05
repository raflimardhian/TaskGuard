-- AlterTable
ALTER TABLE `users` MODIFY `role` ENUM('superadmin', 'admin', 'user') NULL DEFAULT 'user';
