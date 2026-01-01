import React, { useState } from 'react';
import { 
  Box, Typography, TextField, Button, Paper, 
  Alert, FormControl, InputLabel, Select, MenuItem, Avatar, CssBaseline 
} from '@mui/material';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import { signUp } from './api';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({ username: '', password: '', role: 'doctor' });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await signUp(formData);
            setSuccess(true);
            setTimeout(() => navigate('/login'), 1500);
        } catch (err) {
            setError(err.response?.data?.error || 'Kayıt başarısız oldu');
        }
    };

    return (
        <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column',
            minHeight: '100vh', 
            width: '100vw',
            alignItems: 'center', 
            justifyContent: 'center', 
            backgroundColor: '#f0f2f5',
            overflow: 'hidden'
        }}>
            <CssBaseline />
            {/* Formun genişliğini burada sınırlıyoruz (xs: 400px civarı) */}
            <Box sx={{ width: '100%', maxWidth: 400, p: 2 }}>
                <Paper elevation={4} sx={{ 
                    p: 4, 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center', 
                    borderRadius: 3
                }}>
                    <Avatar sx={{ m: 1, bgcolor: 'success.main', width: 56, height: 56 }}>
                        <PersonAddAlt1Icon />
                    </Avatar>
                    <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>Personel Kayıt</Typography>
                    
                    {error && <Alert severity="error" sx={{ width: '100%', mb: 2 }}>{error}</Alert>}
                    {success && <Alert severity="success" sx={{ width: '100%', mb: 2 }}>Kayıt başarılı!</Alert>}

                    <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
                        <TextField
                            margin="normal" required fullWidth label="Kullanıcı Adı"
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                        />
                        <TextField
                            margin="normal" required fullWidth label="Şifre" type="password"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                        <FormControl fullWidth sx={{ mt: 2, mb: 3 }}>
                            <InputLabel>Sistem Rolü</InputLabel>
                            <Select
                                value={formData.role}
                                label="Sistem Rolü"
                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            >
                                <MenuItem value="doctor">Doktor</MenuItem>
                                <MenuItem value="receptionist">Resepsiyon</MenuItem>
                                <MenuItem value="admin">Yönetici</MenuItem>
                            </Select>
                        </FormControl>
                        <Button type="submit" fullWidth variant="contained" color="success" sx={{ py: 1.5, mb: 2, fontWeight: 'bold' }}>
                            KAYDI TAMAMLA
                        </Button>
                        <Button fullWidth variant="text" onClick={() => navigate('/login')}>
                            GİRİŞ SAYFASINA DÖN
                        </Button>
                    </Box>
                </Paper>
            </Box>
        </Box>
    );
};

export default Register;