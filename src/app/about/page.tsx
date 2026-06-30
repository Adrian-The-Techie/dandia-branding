import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';

export default function AboutPage() {
  return (
    <Box sx={{ py: 12, bgcolor: '#f9fafb' }}>
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          gutterBottom
          sx={{ mb: 8, color: '#111827', textAlign: 'center', fontWeight: 900 }}
        >
          About Dandia Branding
        </Typography>

        <Grid container spacing={8} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box component="img" src="https://images.unsplash.com/photo-1558655146-d09347e92766?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" sx={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 3, boxShadow: 3 }} />
                <Box component="img" src="https://images.unsplash.com/photo-1493612276216-ee3925520721?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" sx={{ width: '100%', height: 250, objectFit: 'cover', borderRadius: 3, boxShadow: 3 }} />
              </Box>
              <Box sx={{ pt: 6 }}>
                <Box component="img" src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" sx={{ width: '100%', height: 320, objectFit: 'cover', borderRadius: 3, boxShadow: 3 }} />
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="subtitle2" gutterBottom sx={{ letterSpacing: 2, textTransform: 'uppercase', fontWeight: 800, color: 'secondary.main' }}>
              Our Story
            </Typography>
            <Typography variant="h3" gutterBottom sx={{ color: '#111827', mb: 4, fontWeight: 800 }}>
              Shaping Brands for the Modern World
            </Typography>
            <Typography variant="body1" sx={{ fontSize: '1.1rem', lineHeight: 1.8, mb: 3, color: 'text.secondary' }}>
              At Dandia Branding, we believe that a brand is more than just a logo—it's an experience. We specialize in creating cohesive identities, engaging campaigns, and immersive brand stories that captivate your audience.
            </Typography>
            <Typography variant="body1" sx={{ fontSize: '1.1rem', lineHeight: 1.8, mb: 4, color: 'text.secondary' }}>
              From initial market research to final brand rollout, we work closely with our clients to ensure their vision becomes a reality, leveraging modern aesthetics and proven marketing strategies.
            </Typography>

            <Box sx={{ display: 'flex', gap: 4, pt: 4, borderTop: '1px solid #e5e7eb' }}>
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 900 }} color="primary.main">10+</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>Years Experience</Typography>
              </Box>
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 900 }} color="secondary.main">100+</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>Brands Elevated</Typography>
              </Box>
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 900 }} color="success.main">300%</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>Average ROI</Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
