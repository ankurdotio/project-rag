import { Router } from "express";
import {
  login,
  logout,
  me,
  refresh,
  register,
} from "../controller/auth.controller.js";
import { registerOrganization, loginOrganization } from "../controller/organization.controller.js";
import { requireAuth, requireOrganizationAuth } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { loginValidator, registerValidator, organizationRegisterValidator } from "../validators/auth.validator.js";

const router = Router();

// router.post("/register", registerValidator, validate, register);
router.post("/login", loginValidator, validate, login);
router.post("/refresh", refresh);
router.post("/logout", logout);
router.get("/me", requireAuth, me);


router.post("/organization/register", organizationRegisterValidator, validate, registerOrganization);
router.post("/organization/login", loginValidator, validate, loginOrganization);
router.post('/organization/user/register', requireOrganizationAuth, registerValidator, validate, register);

/**
 * Authentication routes mounted beneath /api/v1/auth.
 */
export default router;
