import express from "express";
import type { Router } from "express";
import Authenticationcontroller from "./controller.js";

export const authRouter: Router = express.Router();

const authenticationController = new Authenticationcontroller();

authRouter.post(
  "/sign-up",
  authenticationController.handleSignup.bind(Authenticationcontroller),
);
