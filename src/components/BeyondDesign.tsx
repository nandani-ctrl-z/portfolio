import './BeyondDesign.css'

export default function BeyondDesign() {
  return (
    <section className="beyond-design" aria-labelledby="beyond-design-title">
      <div className="beyond-copy">
        <span className="beyond-eyebrow">
          <i />
          03 / BEYOND THE DESIGN
        </span>

        <h2 id="beyond-design-title">
          I don't just design
          <br />
          the screen.
          <br />
          <em>I build it.</em>
        </h2>

        <div className="beyond-copy-rule" />

        <p>
          Turning thoughtful designs into responsive, interactive and
          meaningful web experiences — one line of code at a time.
        </p>

        <div className="beyond-sequence" aria-label="Design to code to experience">
          <span>Design</span>
          <i />
          <span>Code</span>
          <i />
          <span>Experience</span>
        </div>

        <div className="beyond-experience">
          <div className="beyond-experience-heading">
            <strong>06</strong>
            <div>
              <span>Months</span>
              <h3>Development Internship Experience</h3>
            </div>
          </div>
          <p>
            Hands-on experience working on real-world development tasks,
            building responsive interfaces and turning design concepts into
            functional web experiences.
          </p>
        </div>
      </div>

      <div className="beyond-illustration">
        <span className="beyond-figure-label">FIG. 03 — FROM FRAME TO BROWSER</span>

        <svg
          viewBox="0 0 760 500"
          role="img"
          aria-labelledby="beyond-visual-title beyond-visual-description"
        >
          <title id="beyond-visual-title">Design becoming a coded web experience</title>
          <desc id="beyond-visual-description">
            A hand-drawn Figma interface flows through code and becomes a finished responsive webpage.
          </desc>

          <defs>
            <marker
              id="beyond-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9" fill="none" stroke="#C85A3F" strokeWidth="1.5" />
            </marker>
          </defs>

          <path className="beyond-orbit orbit-one" d="M46 412 C174 464 272 455 344 397" />
          <path className="beyond-orbit orbit-two" d="M528 52 C658 56 711 135 708 232" />

          <g className="design-sheet">
            <path className="paper-fill" d="M52 90 L265 73 L281 348 L66 363 Z" />
            <path className="sketch-line" d="M52 90 L265 73 L281 348 L66 363 Z" />
            <path className="sketch-line light" d="M56 123 L268 106" />
            <circle cx="73" cy="106" r="4" />
            <circle cx="87" cy="105" r="4" />
            <circle cx="101" cy="103" r="4" />

            <text x="73" y="153" className="mono-label">FIGMA / LANDING PAGE</text>
            <path className="ui-title" d="M75 170 L184 162 M75 184 L151 178" />
            <path className="ui-copy" d="M75 204 L181 196 M76 214 L157 208" />
            <path className="ui-button" d="M76 232 L137 227 L139 247 L77 252 Z" />
            <path className="ui-image" d="M174 147 L252 141 L261 257 L183 264 Z" />
            <path className="ui-image-detail" d="M190 236 C202 191 220 173 248 157" />
            <path className="sketch-line light" d="M77 285 L254 271 M78 301 L145 296 M161 294 L255 287 M79 326 L252 311" />

            <path className="annotation-line" d="M42 208 C19 206 18 180 31 167" />
            <text x="4" y="151" className="hand-note">clear hierarchy</text>
          </g>

          <g className="code-bridge">
            <path className="flow-line" d="M291 199 C329 179 358 178 391 195" markerEnd="url(#beyond-arrow)" />
            <path className="flow-line secondary" d="M292 274 C330 295 359 296 394 278" markerEnd="url(#beyond-arrow)" />

            <g className="code-note">
              <path d="M303 207 L394 199 L402 270 L310 280 Z" />
              <text x="318" y="225" className="code-text">&lt;main&gt;</text>
              <text x="324" y="241" className="code-text accent">className=</text>
              <text x="324" y="257" className="code-text">responsive</text>
              <text x="318" y="272" className="code-text">&lt;/main&gt;</text>
            </g>

            <path className="pencil-mark" d="M344 187 L354 167 L359 171 L349 191 Z" />
            <text x="309" y="316" className="hand-note">build with intention</text>
          </g>

          <g className="browser-sheet">
            <path className="paper-fill" d="M412 108 L707 126 L692 375 L399 356 Z" />
            <path className="sketch-line" d="M412 108 L707 126 L692 375 L399 356 Z" />
            <path className="sketch-line light" d="M410 143 L704 160" />
            <circle cx="432" cy="128" r="4" />
            <circle cx="446" cy="129" r="4" />
            <circle cx="460" cy="130" r="4" />

            <text x="429" y="181" className="mono-label">LIVE / RESPONSIVE</text>
            <path className="browser-title" d="M428 200 L555 207 M428 218 L521 224" />
            <path className="browser-copy" d="M429 240 L548 247 M429 251 L518 257" />
            <path className="browser-button" d="M429 273 L501 278 L499 299 L427 294 Z" />
            <path className="browser-image" d="M567 181 L678 188 L669 307 L558 300 Z" />
            <path className="browser-image-detail" d="M572 284 C593 226 620 205 667 195" />
            <path className="sketch-line light" d="M426 321 L667 336" />

            <path className="annotation-line" d="M654 103 C676 79 700 84 711 101" />
            <text x="624" y="70" className="hand-note">now it moves!</text>
          </g>

          <g className="responsive-phone">
            <path className="paper-fill" d="M633 294 L715 299 L709 436 L627 430 Z" />
            <path className="sketch-line" d="M633 294 L715 299 L709 436 L627 430 Z" />
            <path className="sketch-line light" d="M641 316 L704 320" />
            <path className="phone-title" d="M642 337 L691 340 M642 348 L678 350" />
            <path className="phone-image" d="M642 362 L698 365 L695 405 L639 401 Z" />
            <circle cx="670" cy="419" r="3" />
          </g>

          <g className="journey-labels">
            <text x="91" y="410">01 / DESIGN</text>
            <path d="M181 406 L291 406" />
            <text x="319" y="410">02 / CODE</text>
            <path d="M400 406 L509 406" />
            <text x="531" y="410">03 / EXPERIENCE</text>
          </g>

          <g className="beyond-spark">
            <path d="M721 250 L726 260 L737 265 L726 270 L721 281 L716 270 L705 265 L716 260 Z" />
          </g>
        </svg>
      </div>
    </section>
  )
}
