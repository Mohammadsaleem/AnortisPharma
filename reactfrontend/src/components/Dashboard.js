import React, { useState } from 'react';
import {
  Button,
  Card,
  CardContent,
  CardActions,
  Grid,
  Typography,
  Badge,
  IconButton,
  List,
  ListItem,
  ListItemText
} from '@material-ui/core';
import ShoppingCartIcon from '@material-ui/icons/ShoppingCart';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);

  const products = [
    { id: 'p1', name: 'Paracetamol 500mg (Strip)', price: 2.5, desc: 'Pain reliever and fever reducer' },
    { id: 'p2', name: 'Cough Syrup 100ml', price: 4.75, desc: 'Soothes cough and throat' },
    { id: 'p3', name: 'Vitamin C 1000mg (Box)', price: 6.0, desc: 'Immune support tablets' },
    { id: 'p4', name: 'Antacid Tablets (Strip)', price: 3.0, desc: 'Relieves heartburn' }
  ];

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:5000/logout', {}, { withCredentials: true });
      try { localStorage.removeItem('token'); } catch (e) {}
      try { delete axios.defaults.headers.common['Authorization']; } catch (e) {}
      navigate('/');
    } catch (err) {
      console.error('Logout error', err);
      alert('Logout failed');
    }
  };

  const addToCart = (product) => {
    setCart(prev => {
      const found = prev.find(p => p.id === product.id);
      if (found) {
        return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + 1 } : p);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(p => p.id !== id));
  };

  const totalItems = cart.reduce((s, it) => s + it.qty, 0);

  return (
    <div style={{ padding: 16 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Welcome to Dashboard 🎉</h1>
          <p>You successfully logged in!</p>
        </div>
        <div>
          <IconButton color="inherit" onClick={() => setCartOpen(v => !v)}>
            <Badge badgeContent={totalItems} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
          <Button variant="contained" color="secondary" onClick={handleLogout} style={{ marginLeft: 8 }}>
            Logout
          </Button>
        </div>
      </header>

      {cartOpen && (
        <section style={{ margin: '16px 0' }}>
          <Typography variant="h6">Cart</Typography>
          {cart.length === 0 ? (
            <Typography>No items in cart</Typography>
          ) : (
            <List>
              {cart.map(item => (
                <ListItem key={item.id}>
                  <ListItemText primary={`${item.name} x ${item.qty}`} secondary={`$${(item.price * item.qty).toFixed(2)}`} />
                  <Button onClick={() => removeFromCart(item.id)}>Remove</Button>
                </ListItem>
              ))}
            </List>
          )}
        </section>
      )}

      <Grid container spacing={2}>
        {products.map(p => (
          <Grid item xs={12} sm={6} md={3} key={p.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{p.name}</Typography>
                <Typography variant="body2" color="textSecondary">{p.desc}</Typography>
                <Typography style={{ marginTop: 8, fontWeight: 600 }}>${p.price.toFixed(2)}</Typography>
              </CardContent>
              <CardActions>
                <Button size="small" color="primary" variant="contained" onClick={() => addToCart(p)}>Add to cart</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}

export default Dashboard;