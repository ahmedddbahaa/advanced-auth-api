import * as authService from "../services/auth.service.js";

export const register = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await authService.registerService(email, password);
    res.status(201).json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await authService.loginService(email, password);
    res.json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
};
