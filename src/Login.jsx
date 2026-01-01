import React, { useState } from 'react';
import { Container, Box, Typography, TextField, Button, Paper, Alert, Avatar, CssBaseline } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { signIn } from './api';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await signIn(formData);
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', data.username);
            navigate('/dashboard');
        } catch (err) {
            setError('Geçersiz kullanıcı adı veya şifre');
        }
    };

    return (
        <>
            {/* CssBaseline: Tarayıcının varsayılan marginlerini sıfırlar, ortalamayı garanti eder */}
            <CssBaseline />
            <Box sx={{ 
                height: '100vh',
                width: '100vw',
                display: 'flex', 
                flexDirection: 'column',
                alignItems: 'center', 
                justifyContent: 'center', 
                backgroundColor: '#f4f6f8',
                position: 'fixed', // Ekrandaki diğer her şeyin üstüne tam merkezler
                top: 0,
                left: 0
            }}>
                <Container maxWidth="xs">
                    <Paper elevation={6} sx={{ 
                        p: 4, 
                        display: 'flex', 
                        flexDirection: 'column', 
                        alignItems: 'center', 
                        borderRadius: 4,
                        bgcolor: 'white'
                    }}>
                        <Avatar sx={{ m: 1, bgcolor: 'primary.main', width: 56, height: 56 }}>
                            <LockOutlinedIcon />
                        </Avatar>
                        <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>HBYS Giriş</Typography>
                        
                        {error && <Alert severity="error" sx={{ width: '100%', mb: 2 }}>{error}</Alert>}

                        <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
                            <TextField
                                margin="normal" required fullWidth label="Kullanıcı Adı" autoFocus
                                value={formData.username}
                                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            />
                            <TextField
                                margin="normal" required fullWidth label="Şifre" type="password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                            <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, py: 1.5, mb: 2, borderRadius: 2 }}>
                                SİSTEME GİRİŞ YAP
                            </Button>
                            <Button fullWidth variant="text" onClick={() => navigate('/register')}>
                                YENİ PERSONEL KAYDI
                            </Button>
                        </Box>
                    </Paper>
                </Container>
            </Box>
        </>
    );
};

export default Login;