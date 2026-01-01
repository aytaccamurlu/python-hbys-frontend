import React, { useEffect, useState } from 'react';
import { 
  Box, Drawer, AppBar, Toolbar, List, Typography, Divider, 
  ListItem, ListItemButton, ListItemIcon, ListItemText, Container, Paper, 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, 
  Stack, Alert, CircularProgress 
} from '@mui/material';
import { 
  Dashboard as DashIcon, 
  People, 
  ExitToApp, 
  LocalHospital, 
  PersonAdd, 
  Refresh 
} from '@mui/icons-material';
import { fetchPatients, createPatient, deletePatient } from './api';

const drawerWidth = 260;

const Dashboard = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false); // Modal kontrolü
  const [newPatient, setNewPatient] = useState({ name: '', surname: '', tc_no: '', phone: '' });
  const username = localStorage.getItem('user');

  // Hastaları Getir
  const getPatients = async () => {
    setLoading(true);
    try {
      const { data } = await fetchPatients();
      setPatients(data);
    } catch (err) {
      console.error("Veri çekme hatası:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPatients();
  }, []);

  // Kayıt Formunu Gönder
  const handleSavePatient = async () => {
    try {
      await createPatient(newPatient);
      setOpen(false); // Modalı kapat
      setNewPatient({ name: '', surname: '', tc_no: '', phone: '' }); // Formu sıfırla
      getPatients(); // Listeyi yenile
    } catch (err) {
      alert("Kayıt sırasında hata oluştu!");
    }
  };
// Dashboard bileşeninin içine, handleSavePatient'ın altına ekle
const handleDelete = async (id) => {
    if (window.confirm("Bu hastayı silmek istediğinize emin misiniz?")) {
        try {
            await deletePatient(id);
            getPatients(); // Listeyi yenile
        } catch (err) {
            alert("Silme işlemi başarısız!");
        }
    }
};
  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };

  return (
    <Box sx={{ display: 'flex', backgroundColor: '#f4f6f8', minHeight: '100vh' }}>
      {/* Üst Bar */}
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, backgroundColor: '#1976d2' }}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6" noWrap sx={{ display: 'flex', alignItems: 'center', fontWeight: 'bold' }}>
            <LocalHospital sx={{ mr: 1 }} /> HBYS PANEL
          </Typography>
          <Typography variant="subtitle1">Aktif Kullanıcı: <b>{username}</b></Typography>
        </Toolbar>
      </AppBar>
      
      {/* Yan Menü */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box', borderRight: '1px solid #ddd' },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto', p: 2 }}>
          <List>
            <ListItem disablePadding sx={{ mb: 1 }}>
              <ListItemButton selected sx={{ borderRadius: 2, bgcolor: '#e3f2fd' }}>
                <ListItemIcon><DashIcon color="primary" /></ListItemIcon>
                <ListItemText primary="Hasta Listesi" />
              </ListItemButton>
            </ListItem>
          </List>
          <Divider sx={{ my: 2 }} />
          <List>
            <ListItem disablePadding>
              <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2, color: 'error.main' }}>
                <ListItemIcon><ExitToApp color="error" /></ListItemIcon>
                <ListItemText primary="Güvenli Çıkış" />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>

      {/* Ana İçerik */}
      <Box component="main" sx={{ flexGrow: 1, p: 4, mt: 8 }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#2c3e50' }}>Hasta Yönetimi</Typography>
            <Stack direction="row" spacing={2}>
              <Button variant="outlined" startIcon={<Refresh />} onClick={getPatients}>Yenile</Button>
              <Button 
                variant="contained" 
                startIcon={<PersonAdd />} 
                color="primary" 
                onClick={() => setOpen(true)}
                sx={{ px: 3 }}
              >
                YENİ HASTA EKLE
              </Button>
            </Stack>
          </Box>
          
          <TableContainer component={Paper} elevation={4} sx={{ borderRadius: 4 }}>
            <Table>
              <TableHead sx={{ bgcolor: '#1976d2' }}>
                <TableRow>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>TC Kimlik No</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Ad Soyad</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Telefon</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>İşlemler</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={3} align="center" sx={{ py: 5 }}><CircularProgress /></TableCell></TableRow>
                ) : patients.length > 0 ? (
                  patients.map((p) => (
                    <TableRow key={p._id} hover>
                      <TableCell sx={{ fontWeight: 'bold', color: '#555' }}>{p.tc_no}</TableCell>
                      <TableCell>{p.name} {p.surname}</TableCell>
                      <TableCell>{p.phone}</TableCell>
                      <TableCell>
                        <Button 
                            variant="outlined" 
                            color="error" 
                            size="small"
                            onClick={() => handleDelete(p._id)}
                        >
                            Sil
                        </Button>
                        </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow><TableCell colSpan={3} align="center" sx={{ py: 5 }}>Henüz bir hasta kaydı bulunmuyor.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Container>
      </Box>

      {/* YENİ HASTA EKLEME DİALOG (MODAL) */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: 'bold', bgcolor: '#f5f5f5' }}>Yeni Hasta Kaydı Oluştur</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={3} sx={{ mt: 1 }}>
            <TextField 
              label="TC Kimlik Numarası" fullWidth required 
              onChange={(e) => setNewPatient({...newPatient, tc_no: e.target.value})}
            />
            <Stack direction="row" spacing={2}>
              <TextField 
                label="Ad" fullWidth required 
                onChange={(e) => setNewPatient({...newPatient, name: e.target.value})}
              />
              <TextField 
                label="Soyad" fullWidth required 
                onChange={(e) => setNewPatient({...newPatient, surname: e.target.value})}
              />
            </Stack>
            <TextField 
              label="Telefon Numarası" fullWidth required 
              onChange={(e) => setNewPatient({...newPatient, phone: e.target.value})}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpen(false)} color="inherit">Vazgeç</Button>
          <Button onClick={handleSavePatient} variant="contained" color="primary" sx={{ px: 4 }}>
            HASTAYI KAYDET
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Dashboard;