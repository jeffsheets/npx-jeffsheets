#!/usr/bin/env node

'use strict';

const chalk = require('chalk');
const boxen = require('boxen');

const options = {
  padding: 1,
  margin: 1,
  borderStyle: 'round',
  borderColor: 'cyan',
  backgroundColor: '#000000'
};

const data = {
  name: chalk.bold.cyan('Jeff Sheets'),
  handle: chalk.gray('@jeffsheets'),
  work: chalk.white('Software Engineer'),
  location: chalk.white('Omaha'),

  github: chalk.gray('https://github.com/') + chalk.cyan('jeffsheets'),
  linkedin: chalk.gray('https://linkedin.com/in/') + chalk.cyan('jeffsheets'),
  mastodon: chalk.gray('https://hachyderm.io/') + chalk.cyan('@jeffsheets'),
  bluesky: chalk.gray('https://bsky.app/profile/') + chalk.cyan('sheetsj.com'),
  web: chalk.cyan('https://sheetsj.com'),

  npx: chalk.red('npx') + ' ' + chalk.white('jeffsheets'),

  labelWork: chalk.white.bold('       Work:'),
  labelLocation: chalk.white.bold('   Location:'),
  labelGitHub: chalk.white.bold('     GitHub:'),
  labelLinkedIn: chalk.white.bold('   LinkedIn:'),
  labelMastodon: chalk.white.bold('   Mastodon:'),
  labelBluesky: chalk.white.bold('    Bluesky:'),
  labelWeb: chalk.white.bold('        Web:'),
  labelCard: chalk.white.bold('       Card:')
};

const newline = '\n';
const heading = `${data.name} ${data.handle}`;
const working = `${data.labelWork}  ${data.work}`;
const locating = `${data.labelLocation}  ${data.location}`;
const githubing = `${data.labelGitHub}  ${data.github}`;
const linkedining = `${data.labelLinkedIn}  ${data.linkedin}`;
const mastodoning = `${data.labelMastodon}  ${data.mastodon}`;
const blueskying = `${data.labelBluesky}  ${data.bluesky}`;
const webing = `${data.labelWeb}  ${data.web}`;
const carding = `${data.labelCard}  ${data.npx}`;

const output = heading +
  newline + newline +
  working + newline +
  locating + newline +
  githubing + newline +
  linkedining + newline +
  mastodoning + newline +
  blueskying + newline +
  webing + newline + newline +
  carding;

console.log(chalk.cyan(boxen(output, options)));
