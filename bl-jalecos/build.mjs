import {cpSync,readFileSync,writeFileSync} from 'node:fs'
cpSync('public','dist',{recursive:true})
await import('./src/build.mjs')
