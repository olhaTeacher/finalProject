import React, { useEffect, useState } from 'react';
import { Signup } from '../assets/dummystyles';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Mail, User } from 'lucide-react';

function SignUp() {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [showPassword, setShowPasssword] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: '' });
  const navigate = useNavigate();

  useEffect(() => {
    if (toast.visible) {
      const timer = setTimeout(() => {
        setToast({ visible: false, message: '', type: '' });
        if (toast.type == 'succes') navigate('/login');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { username, email, password } = formData;
    if (!username.trim() || !email.trim() || !password.trim()) {
      setToast({ visible: true, message: 'All fields are required', type: 'error' });
      return;
    }
    setToast({ visible: true, message: 'Creating Account...', type: 'info' });
    setTimeout(() => {
      setToast({ visible: true, message: 'Account Created', type: 'success' });
    }, 2000);
  };
  return (
    <div className={Signup.container}>
      {toast.visible && (
        <div
          className={`${Signup.toastBase} ${
            toast.type == 'success' ? Signup.toastSuccess : Signup.toastError
          } `}>
          {toast.message}
        </div>
      )}
      <div className={Signup.card}>
        <Link to="/" className={Signup.backLink}>
          <ArrowLeft className="mr-1 h-4 w-4 " />
          На головну
        </Link>
        <div className="text-center mb-8">
          <div className={Signup.iconContainer}>
            <User className="h-6 w-6 text-[#43C6AC]" />
          </div>
          <h1 className={Signup.heading}>Створити акаунт</h1>
          <p className={Signup.subtext}>Приєднуйся до нашої спільноти</p>
        </div>

        <form onSubmit={handleSubmit} className={Signup.form}>
          <div>
            <label className={Signup.label}>UserName</label>
            <div className={Signup.inputWrapper}>
              <User className={Signup.iconLeft} />
              <input
                type="text"
                name="username"
                placeholder="Enter Username"
                className={Signup.input}
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className={Signup.label}>Email</label>
            <div className={Signup.inputWrapper}>
              <Mail className={Signup.iconLeft} />
              <input
                type="email"
                name="email"
                placeholder="email@email.com"
                className={Signup.input}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className={Signup.label}>Password</label>
            <div className={Signup.inputWrapper}>
              <Mail className={Signup.iconLeft} />
              <input
                type="password"
                name="password"
                placeholder="*******"
                className={Signup.passwordInput}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />

              <button
                type="button"
                onClick={() => setShowPasssword(!showPassword)}
                className={Signup.togglePassword}>
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>
          <button type="submit" className={Signup.submitBtn}>
            Створити акаунт
          </button>
        </form>
        <div className={Signup.footerText}>
          Уже маєте акаунт?{' '}
          <Link to="/login" className={Signup.link}>
            Логін
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
