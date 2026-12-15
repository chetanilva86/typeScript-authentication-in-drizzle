import express from "express";
import type { Router } from "express";
import Authenticationcontroller from "./controller.js";
import { restrictToAuthenticatedUser } from "../app/middleware/auth-middleware.js";

export const authRouter: Router = express.Router();

const authenticationController = new Authenticationcontroller();

authRouter.post(
  "/sign-up",
  authenticationController.handleSignup.bind(Authenticationcontroller),
);
authRouter.post('/sign-in',authenticationController.handleSignin.bind(authenticationController))

authRouter.get('/me',restrictToAuthenticatedUser(),authenticationController.handleme.bind(authenticationController))
