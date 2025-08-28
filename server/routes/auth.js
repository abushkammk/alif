import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';

const router = express.Router();

// --- РЕГИСТРАЦИЯ (SIGNUP) ---
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1. Проверяем, существует ли пользователь
    const emailExists = await User.findOne({ email: email });
    if (emailExists) {
      return res.status(400).json({ message: 'Пользователь с таким email уже существует' });
    }

    // 2. Хешируем пароль
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Создаем нового пользователя
    const user = new User({
      name: name,
      email: email,
      password: hashedPassword
    });

    // 4. Сохраняем пользователя в базе данных
    await user.save();
    
    // 5. Отправляем успешный ответ
    res.status(201).json({ 
        message: 'Пользователь успешно зарегистрирован'
    });

  } catch (err) {
    console.error('Ошибка при регистрации:', err);
    res.status(500).json({ message: 'Внутренняя ошибка сервера при регистрации' });
  }
});

// --- ВХОД В АККАУНТ (LOGIN) ---
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Ищем пользователя по email
    const user = await User.findOne({ email: email });
    if (!user) {
      return res.status(400).json({ message: 'Неверный email или пароль' });
    }

    // 2. Сравниваем введенный пароль с хешем в базе
    const validPass = await bcrypt.compare(password, user.password);
    if (!validPass) {
      return res.status(400).json({ message: 'Неверный email или пароль' });
    }

    // 3. Если все верно, создаем JWT токен
    const tokenPayload = { 
        _id: user._id, 
        name: user.name, 
        email: user.email 
    };
    
    const token = jwt.sign(
        tokenPayload, 
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
    );
    
    // 4. Отправляем токен клиенту
    res.status(200).json({
      token: token
    });

  } catch (err) {
    console.error('Ошибка при входе:', err);
    res.status(500).json({ message: 'Внутренняя ошибка сервера при входе' });
  }
});

export default router;