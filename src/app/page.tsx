'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Link from 'next/link';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import BrushIcon from '@mui/icons-material/Brush';
import CampaignIcon from '@mui/icons-material/Campaign';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import RecordVoiceOverIcon from '@mui/icons-material/RecordVoiceOver';
import CmsHeroSection from '../components/CmsHeroSection';

export default function Home() {
  return (
    <Box>
      {/* Hero Section — CMS Controlled */}
      <CmsHeroSection
        platform="Branding"
        primaryColor="#E12228"
        ctaPrimaryLabel="Explore Services"
        ctaPrimaryHref="/services"
        ctaSecondaryLabel="Learn More"
        ctaSecondaryHref="/about"
        ctaColor="secondary"
        fallback={{
          title: 'Stand Out with Dandia Branding',
          subtitle: 'From compelling storytelling to stunning visual identities. We craft experiences that resonate with your audience and drive growth.',
          badge: 'Elevating Your Presence',
        }}
      />

      {/* Unique Selling Points */}
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h3" sx={{ fontWeight: 800, color: '#111827' }}>
            Our Edge
          </Typography>
          <Box sx={{ width: 60, height: 4, bgcolor: 'secondary.main', mx: 'auto', mt: 2, borderRadius: 2 }} />
        </Box>
        <Grid container spacing={4}>
          {[
            { title: 'Creative Excellence', desc: 'Design that speaks volumes and captures your unique essence.', icon: <BrushIcon fontSize="large" color="secondary" /> },
            { title: 'Strategic Marketing', desc: 'Data-driven campaigns to reach the right people at the right time.', icon: <CampaignIcon fontSize="large" color="secondary" /> },
            { title: 'Growth Oriented', desc: 'Everything we do is focused on scaling your market presence.', icon: <TrendingUpIcon fontSize="large" color="secondary" /> },
            { title: 'Compelling Voice', desc: 'Storytelling that builds trust and lasting customer relationships.', icon: <RecordVoiceOverIcon fontSize="large" color="secondary" /> }
          ].map((feature, idx) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={idx}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: '#f9fafb', border: '1px solid #f3f4f6', transition: 'all 0.3s', '&:hover': { transform: 'translateY(-5px)', borderColor: 'secondary.main', boxShadow: 3 } }}>
                <CardContent sx={{ flexGrow: 1, p: 4 }}>
                  <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                  <Typography gutterBottom variant="h6" component="h2" sx={{ fontWeight: 800, color: '#1f2937' }}>
                    {feature.title}
                  </Typography>
                  <Typography color="#6b7280" variant="body2" sx={{ lineHeight: 1.6 }}>
                    {feature.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Why Choose Us - Dark Section */}
      <Box sx={{ bgcolor: '#0f172a', py: 12, color: 'white', position: 'relative', overflow: 'hidden' }}>
        <Box sx={{ position: 'absolute', top: 0, right: 0, width: 800, height: 800, bgcolor: 'rgba(225, 34, 40, 0.1)', borderRadius: '50%', filter: 'blur(80px)', transform: 'translate(30%, -30%)' }} />
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Grid container spacing={8} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, md: 5 }}>
              <Typography variant="h3" sx={{ fontWeight: 800 }} gutterBottom>
                Why Dandia Branding?
              </Typography>
              <Typography variant="h6" sx={{ color: 'grey.400', mb: 4, fontWeight: 400 }}>
                We bridge the gap between aesthetics and strategy. Our team ensures your brand not only looks good, but performs exceptionaly.
              </Typography>
              <Box sx={{ width: 60, height: 4, bgcolor: 'primary.main', borderRadius: 2 }} />
            </Grid>
            <Grid size={{ xs: 12, md: 7 }}>
              <Grid container spacing={3}>
                {[
                  { title: "Visual Identity", desc: "Logos, colors, and typography that impress." },
                  { title: "Digital Campaigns", desc: "SEO, social media, and paid ads." },
                  { title: "Content Creation", desc: "High quality video and copy." },
                  { title: "Brand Strategy", desc: "Positioning your business for long-term success." }
                ].map((item, i) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={i}>
                    <Box sx={{ p: 3, bgcolor: 'rgba(255,255,255,0.03)', borderRadius: 2, border: '1px solid rgba(255,255,255,0.05)', '&:hover': { bgcolor: 'rgba(255,255,255,0.06)' } }}>
                      <Typography variant="h6" sx={{ fontWeight: 700 }} gutterBottom>
                        {item.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'grey.400' }}>
                        {item.desc}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Trusted Brands */}
      <Container maxWidth="lg" sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="overline" sx={{ fontWeight: 800, color: 'grey.500', letterSpacing: 2 }}>
          Trusted by local and global brands
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: { xs: 4, md: 8 }, mt: 4, opacity: 0.6 }}>
          {["Safaricom", "Airtel", "Standard Chartered", "Cleanshelf", "Machakos County", "LITS"].map((partner, i) => (
            <Typography key={i} variant="h5" sx={{ fontWeight: 800, color: 'grey.600', '&:hover': { color: 'secondary.main', opacity: 1, transition: '0.3s' } }}>
              {partner}
            </Typography>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
