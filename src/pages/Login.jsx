import { useEffect, useState } from 'react';
import api from "axios";
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const handleLogin = async (e) => {
    e.preventDefault();
    let newErrors = { email: "", password: "" };
    let hasError = false;

    // VALIDASI FORM
    if (!email) {
      newErrors.email = "Email tidak boleh kosong";
      hasError = true;
    }

    if (!password) {
      newErrors.password = "Password tidak boleh kosong";
      hasError = true;
    }

    setErrors(newErrors);
    if (hasError) return;

    // LOGIN API dengan SweetAlert2 Loading
    try {
   
      const res = await api.post(`${import.meta.env.VITE_API_URL}/login`,{
        email,
        password,
      },{showLoading: true});

      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      Swal.close(); // tutup loading
      navigate("/dashboard");
    } catch (err) {
      Swal.close(); // tutup loading

      Swal.fire({
        icon: 'error',
        title: 'Login Gagal',
        text: err.response?.data?.message || "Email atau password salah!",
      });
    }
  };

  useEffect(() => {
    const loadScript = (src) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      document.head.appendChild(s);
      return s;
    };

    const scripts = [
      "src/assets/vendor/js/helpers.js",
      "src/assets/vendor/js/template-customizer.js",
      "src/assets/js/config.js",
      "src/assets/vendor/libs/jquery/jquery.js",
      "src/assets/vendor/libs/popper/popper.js",
      "src/assets/vendor/js/bootstrap.js",
      "src/assets/vendor/libs/node-waves/node-waves.js",
      "src/assets/vendor/libs/perfect-scrollbar/perfect-scrollbar.js",
      "src/assets/vendor/libs/hammer/hammer.js",
      "src/assets/vendor/libs/i18n/i18n.js",
      "src/assets/vendor/libs/typeahead-js/typeahead.js",
      "src/assets/vendor/js/menu.js",
      "src/assets/vendor/libs/@form-validation/popular.js",
      "src/assets/vendor/libs/@form-validation/bootstrap5.js",
      "src/assets/vendor/libs/@form-validation/auto-focus.js",
    ];

    const loaded = scripts.map(loadScript);

    return () => {
      loaded.forEach((el) => document.head.removeChild(el));
    };
  }, []);

  return (
    <>
      <style>{`
        .auth-cover-bg {
          position: absolute;
          width: 100%;
          pointer-events: none;
          inset-inline-start: 0;
          inset-block-end: 0;
          z-index: 0;
        }
      `}</style>

      <div className="authentication-wrapper authentication-cover p-0">
        {/* LOGO BRAND */}
        <a href="/dashboard" className="auth-cover-brand d-flex align-items-center gap-2">
          <span className="app-brand-logo demo">
            <span className="text-primary">
              <svg width={32} height={18} viewBox="0 0 38 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M30.0944 2.22569C29.0511 0.444187 26.7508 -0.172113 24.9566 0.849138C23.1623 1.87039 22.5536 4.14247 23.5969 5.92397L30.5368 17.7743C31.5801 19.5558 33.8804 20.1721 35.6746 19.1509C37.4689 18.1296 38.0776 15.8575 37.0343 14.076L30.0944 2.22569Z"
                  fill="currentColor"
                />
              </svg>
            </span>
          </span>
          <span className="app-brand-text demo text-heading fw-semibold">Materialize</span>
        </a>

        <div className="authentication-inner row m-0" style={{ minHeight: '100vh' }}>
          {/* LEFT */}
          <div className="d-none d-lg-flex col-lg-7 col-xl-8 align-items-center justify-content-center p-12 pb-2 position-relative" style={{ backgroundColor: '#78716dff' }}>
            <img src="src/assets/img/illustrations/auth-login-illustration-light.png" className="auth-cover-illustration w-100" alt="auth-illustration" />
            <img src="src/assets/img/illustrations/auth-cover-login-mask-light.png" className="auth-cover-bg" alt="mask" />
          </div>

          {/* RIGHT */}
          <div className="d-flex col-12 col-lg-5 col-xl-4 align-items-center authentication-bg position-relative py-sm-12 px-12 py-6">
            <div className="w-400 w-sm-75 w-md-50 w-lg-100 mx-auto pt-5 pt-lg-0 px-12">

              <h4 className="mb-1 text-center text-lg-start">Welcome to Materialize! 👋</h4>
              <p className="mb-5 text-center text-lg-start">Please sign-in to your account and start the adventure</p>

              <form id="formAuthentication" className="mb-5" onSubmit={handleLogin}>
                <div className="form-floating form-floating-outline mb-5">
                  <input
                    type="text"
                    className={`form-control ${errors.email ? "is-invalid" : ""}`}
                    id="email"
                    placeholder="Enter your email or username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <label htmlFor="email">Email or Username</label>
                  {errors.email && <small className="text-danger">{errors.email}</small>}
                </div>

                <div className="mb-5">
                  <div className="form-password-toggle form-control-validation">
                    <div className="input-group input-group-merge">
                      <div className="form-floating form-floating-outline">
                        <input
                          type={showPassword ? "text" : "password"}
                          id="password"
                          className={`form-control ${errors.password ? "is-invalid" : ""}`}
                          name="password"
                          placeholder="············"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                        <label htmlFor="password">Password</label>
                      </div>
                      <span className="input-group-text cursor-pointer" onClick={() => setShowPassword(!showPassword)}>
                        <i className={`icon-base ri ${showPassword ? "ri-eye-line" : "ri-eye-off-line"}`} style={{ fontSize: "0.9rem" }} />
                      </span>
                    </div>
                    {errors.password && <small className="text-danger">{errors.password}</small>}
                  </div>
                </div>

                <button className="btn btn-primary d-grid w-100">Sign in</button>
              </form>

            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
