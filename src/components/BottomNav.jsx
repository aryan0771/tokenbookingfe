import React, { useState } from 'react';
import { BottomNavigation, BottomNavigationAction, Paper, Box } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import PersonIcon from '@mui/icons-material/Person';
import SettingsIcon from '@mui/icons-material/Settings';
import InfoIcon from '@mui/icons-material/Info';
import GroupIcon from '@mui/icons-material/Group';

const navItems = [
  { label: 'Home', icon: HomeIcon, value: 'home' },
  { label: 'Timing', icon: GroupIcon, value: 'timing' },
  { label: 'About', icon: SettingsIcon, value: 'about' },
  { label: 'Help', icon: InfoIcon, value: 'help' },
];

const BottomNav = () => {
  const [value, setValue] = useState('home');

  return (
    <Paper
      sx={{
        position: 'fixed',
        bottom: 16,      // small margin from bottom
        left: 16,
        right: 16,
        zIndex: 1000,
        pt: 1,           // padding from top inside Paper
        pb: 1,           // padding from bottom
        // borderRadius: 2, // rounded corners
      }}
      elevation={3}
    >
      <BottomNavigation
        showLabels
        value={value}
        onChange={(event, newValue) => setValue(newValue)}
      >
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isSelected = value === item.value;

          return (
            <BottomNavigationAction
              key={item.value}
              label={item.label}
              value={item.value}
              sx={{
                color: '#000000', // label color
                '&.Mui-selected': { color: '#880D1E', // label color when selected 
                },
              }}
              icon={
                <Box
                  sx={{
                    width: isSelected ? 48 : 40,          // slightly bigger if selected
                    height: isSelected ? 48 : 40,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: isSelected ? '#FCE8EB' : '#E7E7E7', // circle background
                    transition: 'all 0.2s ease',
                  }}
                >
                  <IconComponent
                    sx={{
                      color: isSelected ? '#880D1E' : '#000000',
                      fontSize: isSelected ? 24 : 20,
                      transition: 'all 0.2s ease',
                    }}
                  />
                </Box>
              }
            />
          );
        })}
      </BottomNavigation>
    </Paper>
  );
};

export default BottomNav;