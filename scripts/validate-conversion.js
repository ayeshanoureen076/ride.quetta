#!/usr/bin/env node

/**
 * RideQuetta Next.js Conversion Validation Script
 * 
 * This script verifies that all critical files are in place and properly configured
 * for the Next.js conversion.
 */

const fs = require('fs');
const path = require('path');

const checks = [
  // Configuration files
  { name: 'next.config.mjs', path: './next.config.mjs', critical: true },
  { name: 'postcss.config.mjs', path: './postcss.config.mjs', critical: true },
  { name: 'tailwind.config.js', path: './tailwind.config.js', critical: true },
  { name: 'jsconfig.json', path: './jsconfig.json', critical: true },
  
  // Styling
  { name: 'app/globals.css', path: './app/globals.css', critical: true },
  
  // Layout
  { name: 'app/layout.jsx', path: './app/layout.jsx', critical: true },
  
  // Core pages
  { name: 'app/page.jsx (Home)', path: './app/page.jsx', critical: true },
  { name: 'app/login/page.jsx', path: './app/login/page.jsx', critical: false },
  { name: 'app/signup/page.jsx', path: './app/signup/page.jsx', critical: false },
  { name: 'app/book-ride/page.jsx', path: './app/book-ride/page.jsx', critical: false },
  
  // Libraries
  { name: 'src/lib/utils.js', path: './src/lib/utils.js', critical: true },
  { name: 'src/lib/auth-context.jsx', path: './src/lib/auth-context.jsx', critical: true },
  { name: 'src/lib/fare.js', path: './src/lib/fare.js', critical: false },
  
  // Integrations
  { name: 'src/integrations/supabase.js', path: './src/integrations/supabase.js', critical: true },
  
  // Components
  { name: 'src/components/layout/Header.jsx', path: './src/components/layout/Header.jsx', critical: false },
  { name: 'src/components/layout/Footer.jsx', path: './src/components/layout/Footer.jsx', critical: false },
  { name: 'src/components/layout/PageShell.jsx', path: './src/components/layout/PageShell.jsx', critical: false },
  { name: 'src/components/RealtimeNotifications.jsx', path: './src/components/RealtimeNotifications.jsx', critical: false },
  { name: 'src/components/BookingForm.jsx', path: './src/components/BookingForm.jsx', critical: false },
  
  // UI Components (Core set)
  { name: 'src/components/ui/button.jsx', path: './src/components/ui/button.jsx', critical: false },
  { name: 'src/components/ui/input.jsx', path: './src/components/ui/input.jsx', critical: false },
  { name: 'src/components/ui/label.jsx', path: './src/components/ui/label.jsx', critical: false },
  { name: 'src/components/ui/card.jsx', path: './src/components/ui/card.jsx', critical: false },
  { name: 'src/components/ui/form.jsx', path: './src/components/ui/form.jsx', critical: false },
  { name: 'src/components/ui/select.jsx', path: './src/components/ui/select.jsx', critical: false },
  
  // Env
  { name: '.env.example', path: './.env.example', critical: false },
  { name: 'package.json', path: './package.json', critical: true },
];

console.log('\n🔍 RideQuetta Next.js Conversion Validation\n');
console.log('=' .repeat(60));

let criticalPassed = 0;
let criticalTotal = 0;
let optionalPassed = 0;
let optionalTotal = 0;

checks.forEach((check) => {
  const fullPath = path.resolve(check.path);
  const exists = fs.existsSync(fullPath);
  
  const icon = exists ? '✅' : '❌';
  const label = check.critical ? '[CRITICAL]' : '[OPTIONAL]';
  
  console.log(`${icon} ${label.padEnd(12)} ${check.name}`);
  
  if (check.critical) {
    criticalTotal++;
    if (exists) criticalPassed++;
  } else {
    optionalTotal++;
    if (exists) optionalPassed++;
  }
});

console.log('=' .repeat(60));
console.log(`\nCritical Files: ${criticalPassed}/${criticalTotal} ✅`);
console.log(`Optional Files: ${optionalPassed}/${optionalTotal}`);

const allCriticalPassed = criticalPassed === criticalTotal;
const status = allCriticalPassed ? '✅ READY' : '❌ INCOMPLETE';

console.log(`\nStatus: ${status}\n`);

if (!allCriticalPassed) {
  console.log('❌ Critical files are missing. The project may not work correctly.');
  process.exit(1);
} else {
  console.log('✅ All critical files are present!');
  console.log('\nNext steps:');
  console.log('1. Run: npm install');
  console.log('2. Create .env.local with Supabase credentials');
  console.log('3. Run: npm run dev');
  console.log('4. Open http://localhost:3000');
  console.log('\nFor more info, see QUICK_START.md\n');
}
