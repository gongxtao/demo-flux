import { KontextProvider } from '../../lib/useKontextState'
import Uploader from '../../components/Uploader'
import UrlInput from '../../components/UrlInput'
import PromptChips from '../../components/PromptChips'
import TileGroup from '../../components/TileGroup'
import SegmentedControl from '../../components/SegmentedControl'
import Switch from '../../components/Switch'
import GenerateButton from '../../components/GenerateButton'
import CompareImage from '../../components/CompareImage'
import Examples from '../../components/Examples'
import Faq from '../../components/Faq'
 

export default function Page() {
  const beforeSrc = 'https://s.magicaitool.com/flux-ai/flux-kontext/showcase/before-1.webp'
  return (
    <KontextProvider>
      <div className="layout">
        <main className="main">
          <section className="section">
            
            <div className="card card--rounded grid grid--2">
              <div className="form">
                <div className="form__group">
                  <div className="label label--row"><span>Image (Optional)</span><div className="label__right"><button className="badge-btn" id="urlBtn">URL</button></div></div>
                  <div className="uploader">
                    <div className="uploader__drop">
                      <svg className="uploader__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="14" rx="2"></rect><path d="M8 13l4-4 4 4"></path><path d="M12 9v8"></path></svg>
                      <div>Drag &amp; drop or <a id="browseLink" href="#">browse</a></div>
                      <div>PNG, JPG, JPEG or WEBP (max 10MB each)</div>
                      <div>Support multiple images</div>
                    </div>
                    <Uploader />
                    <div className="uploader__list" id="fileList"></div>
                  </div>
                </div>
                <div className="form__group" id="urlGroup">
                  <label className="label">URL</label>
                  <UrlInput />
                </div>
                <div className="form__group">
                  <div className="label label--row"><span>Prompt</span><div className="label__right"><span style={{color:'#6b7280',fontSize:13}}>Translate</span><div className="switch switch--blue"><input type="checkbox" /><div className="switch__knob"></div></div></div></div>
                  <PromptChips />
                </div>
                <div className="form__group">
                  <label className="label">Image Dimensions</label>
                  <TileGroup />
                </div>
                <div className="more" id="moreOptions">
                  <div className="form__group">
                    <label className="label">Model</label>
                    <div className="options">
                      <label className="option"><input type="radio" name="model" value="pro" defaultChecked /> Pro</label>
                      <label className="option"><input type="radio" name="model" value="max" /> Max</label>
                    </div>
                  </div>
                  <div className="form__group">
                    <label className="label">Number of Images</label>
                    <SegmentedControl />
                  </div>
                  <div className="form__group">
                    <label className="label">Seed</label>
                    <input className="input" placeholder="可选" />
                  </div>
                  <div className="form__group">
                    <div className="label label--row"><span>Watermark</span><div className="label__right"><Switch /></div></div>
                  </div>
                </div>
                <div className="form__actions">
                  <GenerateButton />
                  <span className="credits">6 Credits</span>
                </div>
              </div>
              <div className="result">
                <h3 className="result__title">Flux Kontext Result</h3>
                <div className="result__time">Result Time 30s – 1min</div>
                <CompareImage beforeSrc={beforeSrc} />
              </div>
            </div>
          </section>
          <section className="section">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Flux Kontext</h1>
              <h2 className="text-lg text-gray-600 max-w-2xl mx-auto">AI Text-to-Image Editing Models with Character Consistency</h2>
            </div>
            <Examples />
          </section>
          <section className="section">
            <Faq />
          </section>
        </main>
      </div>
    </KontextProvider>
  )
}
