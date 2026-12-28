import { define, html, router } from 'hybrids'
import { sharedStyles } from '../styles'

const AboutView = define({
  [router.connect]: {
    url: '/about',
  },
  tag: 'about-view',
  render: () =>
    html`
      <div class="about">
        <h1>This is an about page</h1>
      </div>
    `.css`${sharedStyles}`,
})

export default AboutView
