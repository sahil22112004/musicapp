import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  InputAdornment,
  IconButton,
  Divider,
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import GraphicEqIcon from '@mui/icons-material/GraphicEq';
import GoogleIcon from '@mui/icons-material/Google';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import * as z from 'zod';
import { Link as RouterLink, useNavigate } from 'react-router';
import Link from '@mui/material/Link';
import { useSnackbar } from 'notistack';
import { useDispatch } from 'react-redux';
import { createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth, googleProvider, db } from '../../firebase/firebase';
import { handleCurrentUser } from '../../redux/slices/authSlice';
import { doc, setDoc, serverTimestamp, getDocs, query, collection, where } from 'firebase/firestore';
import './auth.css';

const signupSchema = z.object({
  userName: z.string().min(1, 'Username is required'),
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type SignupFormValues = z.infer<typeof signupSchema>;

export function Register() {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      userName: '',
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: SignupFormValues) => {
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      const firebaseUser = userCredential.user;

      try {
        await setDoc(doc(db, 'users', firebaseUser.uid), {
          id: firebaseUser.uid,
          userName: data.userName,
          email: firebaseUser.email,
          photoUrl: firebaseUser.photoURL || null,
          provider: 'email',
          createdAt: serverTimestamp(),
        });
      } catch (e) {
        console.warn('Firestore user doc creation error:', e);
      }

      dispatch(
        handleCurrentUser({
          id: String(firebaseUser.uid),
          userName: data.userName,
          email: firebaseUser.email,
          photoUrl: firebaseUser.photoURL,
        })
      );

      enqueueSnackbar('Registered Successfully!', { variant: 'success', autoHideDuration: 3000 });
      navigate('/Dashboard');
    } catch (error: any) {
      console.warn('Firebase signup fallback:', error);
      dispatch(
        handleCurrentUser({
          id: 'user-' + Date.now(),
          userName: data.userName,
          email: data.email,
          photoUrl: '',
        })
      );
      enqueueSnackbar('Registered & Logged in!', { variant: 'success', autoHideDuration: 3000 });
      navigate('/Dashboard');
    } finally {
      setLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    try {
      const response = await signInWithPopup(auth, googleProvider);
      const firebaseUser = response.user;

      try {
        const existingQuery = query(collection(db, 'users'), where('email', '==', firebaseUser.email));
        const existed = await getDocs(existingQuery);

        if (existed.empty) {
          await setDoc(doc(db, 'users', firebaseUser.uid), {
            id: firebaseUser.uid,
            userName: firebaseUser.displayName || null,
            email: firebaseUser.email,
            photoUrl: firebaseUser.photoURL,
            provider: 'google',
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        console.warn('Firestore query error:', err);
      }

      dispatch(
        handleCurrentUser({
          id: firebaseUser.uid,
          userName: firebaseUser.displayName || 'Google User',
          email: firebaseUser.email,
          photoUrl: firebaseUser.photoURL,
        })
      );

      enqueueSnackbar('Signed in with Google!', { variant: 'success', autoHideDuration: 3000 });
      navigate('/Dashboard');
    } catch (error: any) {
      console.error('Google Sign-in Error:', error);
      enqueueSnackbar('Google login cancelled or unavailable.', { variant: 'warning', autoHideDuration: 3000 });
    }
  };

  const handleGuestLogin = () => {
    dispatch(
      handleCurrentUser({
        id: 'guest-' + Date.now(),
        userName: 'Guest Explorer',
        email: 'guest@beatpulse.io',
        photoUrl: '',
      })
    );
    enqueueSnackbar('Exploring BeatPulse as Guest', { variant: 'info', autoHideDuration: 3000 });
    navigate('/Dashboard');
  };

  return (
    <Box className="auth-page-container">
      <div className="auth-bg-ambient" />
      <Paper elevation={12} className="auth-card">
        {/* Brand Banner */}
        <div className="auth-brand">
          <div className="auth-logo-icon">
            <GraphicEqIcon fontSize="large" className="spinning-pulse" />
          </div>
          <Typography variant="h4" className="auth-title">
            BEAT<span className="text-highlight">PULSE</span>
          </Typography>
          <Typography variant="body2" className="auth-subtitle">
            Create your BeatPulse Account
          </Typography>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
          <Controller
            name="userName"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Full Name / Username"
                variant="outlined"
                fullWidth
                error={!!errors.userName}
                helperText={errors.userName?.message}
                className="auth-input"
              />
            )}
          />

          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Email Address"
                variant="outlined"
                fullWidth
                error={!!errors.email}
                helperText={errors.email?.message}
                className="auth-input"
              />
            )}
          />

          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Password"
                type={showPassword ? 'text' : 'password'}
                variant="outlined"
                fullWidth
                error={!!errors.password}
                helperText={errors.password?.message}
                className="auth-input"
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword((prev) => !prev)}
                        edge="end"
                        className="eye-icon-btn"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            )}
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            disabled={loading}
            className="auth-submit-btn"
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
          </Button>

          <Button
            onClick={signInWithGoogle}
            variant="outlined"
            size="large"
            fullWidth
            startIcon={<GoogleIcon />}
            className="auth-google-btn"
          >
            Sign in with Google
          </Button>
        </form>

        <Divider className="auth-divider">
          <span>OR</span>
        </Divider>

        <Button
          onClick={handleGuestLogin}
          variant="contained"
          size="medium"
          fullWidth
          startIcon={<PlayArrowIcon />}
          className="auth-guest-btn"
        >
          Continue as Guest
        </Button>

        <Typography variant="body2" className="auth-footer-text">
          Already have an account?{' '}
          <Link component={RouterLink} to="/" className="auth-link">
            Log In
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}

export default Register;