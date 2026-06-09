// @ts-ignore
import { setup } from '@css-render/vue3-ssr'
import { defineNuxtPlugin } from '#app'

export default defineNuxtPlugin((nuxtApp) => {
  if (process.server) {
    const { collect } = setup(nuxtApp.vueApp)
    
    nuxtApp.hook('app:rendered', (ctx) => {
      const styles = collect()
      const styleTags = styles.split('</style>')
        .map(s => s.trim())
        .filter(s => s.length > 0)
      
      const headStyles = []
      
      for (const block of styleTags) {
        const idMatch = block.match(/cssr-id="(.+?)"/)
        const firstTagEnd = block.indexOf('>')
        
        if (idMatch && firstTagEnd > -1) {
          const styleContent = block.slice(firstTagEnd + 1)
          headStyles.push({
            'cssr-id': idMatch[1],
            innerHTML: styleContent
          })
        }
      }
      
      if (ctx.ssrContext && ctx.ssrContext.head) {
        ctx.ssrContext.head.push({
          style: headStyles
        })
      }
    })
  }
})
