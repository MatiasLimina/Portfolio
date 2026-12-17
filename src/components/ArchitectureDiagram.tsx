import { useLanguage } from '../i18n/LanguageContext';

export function ArchitectureDiagram() {
  const { messages } = useLanguage();

  return (
    <div className="arch">
      <svg
        className="arch-wide"
        viewBox="0 0 900 272"
        role="img"
        aria-labelledby="arch-wide-title"
        aria-describedby="arch-wide-desc"
        focusable="false"
      >
        <title id="arch-wide-title">{messages['arch.title']}</title>
        <desc id="arch-wide-desc">{messages['arch.desc']}</desc>

        <rect className="boundary" x="150" y="34" width="560" height="226" rx="18" />
        <text className="zone" x="166" y="24">
          {messages['arch.device']}
        </text>

        <rect className="node" x="6" y="62" width="122" height="54" rx="10" />
        <text className="nt" x="67" y="85" textAnchor="middle">
          OpenFoodFacts
        </text>
        <text className="ns" x="67" y="103" textAnchor="middle">
          {messages['arch.offSub']}
        </text>

        <rect className="node" x="172" y="62" width="168" height="54" rx="10" />
        <text className="nt" x="256" y="85" textAnchor="middle">
          {messages['arch.capture']}
        </text>
        <text className="ns" x="256" y="103" textAnchor="middle">
          {messages['arch.captureSub']}
        </text>

        <rect className="node" x="172" y="178" width="168" height="60" rx="10" />
        <text className="nt" x="256" y="202" textAnchor="middle">
          {messages['arch.catalog']}
        </text>
        <text className="ns" x="256" y="221" textAnchor="middle">
          {messages['arch.catalogSub']}
        </text>

        <path className="node core" d="M392 118a64 13 0 0 1 128 0v62a64 13 0 0 1-128 0Z" />
        <path d="M392 118a64 13 0 0 0 128 0" fill="none" stroke="#7AD8F7" strokeOpacity=".7" />
        <text className="nt" x="456" y="152" textAnchor="middle">
          Dexie
        </text>
        <text className="ns" x="456" y="170" textAnchor="middle">
          IndexedDB
        </text>

        <rect className="node" x="560" y="56" width="134" height="54" rx="10" />
        <text className="nt" x="627" y="79" textAnchor="middle">
          React 19
        </text>
        <text className="ns" x="627" y="97" textAnchor="middle">
          {messages['arch.uiSub']}
        </text>

        <rect className="node" x="560" y="128" width="134" height="54" rx="10" />
        <text className="nt" x="627" y="151" textAnchor="middle">
          {messages['arch.parser']}
        </text>
        <text className="ns" x="627" y="169" textAnchor="middle">
          {messages['arch.parserSub']}
        </text>

        <rect className="node" x="560" y="200" width="134" height="48" rx="10" />
        <text className="nt" x="627" y="220" textAnchor="middle">
          {messages['arch.backup']}
        </text>
        <text className="ns" x="627" y="237" textAnchor="middle">
          {messages['arch.backupSub']}
        </text>

        <rect className="node away" x="752" y="120" width="142" height="70" rx="10" />
        <text className="nt" x="823" y="146" textAnchor="middle">
          {messages['arch.chat']}
        </text>
        <text className="ns" x="823" y="164" textAnchor="middle">
          {messages['arch.chatSub']}
        </text>
        <text className="ns" x="823" y="180" textAnchor="middle">
          (ADR 0002)
        </text>

        <path className="edge soft" d="M128 89H172" markerStart="url(#mk)" markerEnd="url(#mk)" />
        <path className="edge" d="M340 89C372 89 380 112 392 124" markerEnd="url(#mk)" />
        <path className="edge soft" d="M340 208C372 208 380 186 392 176" markerEnd="url(#mk)" />
        <text className="el" x="352" y="250">
          {messages['arch.shadow']}
        </text>
        <path className="edge" d="M520 124C540 112 540 84 560 83" markerEnd="url(#mk)" />
        <path className="edge" d="M520 152H560" markerStart="url(#mk)" markerEnd="url(#mk)" />
        <path className="edge" d="M520 176C540 190 540 224 560 224" markerStart="url(#mk)" markerEnd="url(#mk)" />
        <path className="edge cross" d="M694 145H752" markerEnd="url(#mk-x)" />
        <path className="edge cross" d="M752 166H694" markerEnd="url(#mk-x)" />
        <text className="el cross" x="723" y="136" textAnchor="middle">
          prompt
        </text>
        <text className="el cross" x="723" y="184" textAnchor="middle">
          JSON
        </text>
      </svg>

      <svg
        className="arch-tall"
        viewBox="0 0 340 600"
        role="img"
        aria-labelledby="arch-tall-title"
        aria-describedby="arch-tall-desc"
        focusable="false"
      >
        <title id="arch-tall-title">{messages['arch.title']}</title>
        <desc id="arch-tall-desc">{messages['arch.desc']}</desc>

        <rect className="node away" x="90" y="6" width="160" height="62" rx="10" />
        <text className="nt" x="170" y="31" textAnchor="middle">
          {messages['arch.chat']}
        </text>
        <text className="ns" x="170" y="50" textAnchor="middle">
          {messages['arch.chatSubLong']}
        </text>
        <path className="edge cross" d="M150 68V122" markerEnd="url(#mk-x)" />
        <path className="edge cross" d="M190 122V68" markerEnd="url(#mk-x)" />
        <text className="el cross" x="142" y="100" textAnchor="end">
          prompt
        </text>
        <text className="el cross" x="198" y="100">
          JSON
        </text>

        <rect className="boundary" x="6" y="130" width="328" height="384" rx="18" />
        <text className="zone" x="22" y="156">
          {messages['arch.deviceShort']}
        </text>

        <rect className="node" x="22" y="172" width="140" height="56" rx="10" />
        <text className="nt" x="92" y="196" textAnchor="middle">
          {messages['arch.parser']}
        </text>
        <text className="ns" x="92" y="214" textAnchor="middle">
          {messages['arch.parserSub']}
        </text>
        <rect className="node" x="178" y="172" width="140" height="56" rx="10" />
        <text className="nt" x="248" y="196" textAnchor="middle">
          React 19
        </text>
        <text className="ns" x="248" y="214" textAnchor="middle">
          {messages['arch.uiSubShort']}
        </text>

        <path className="node core" d="M106 262a64 13 0 0 1 128 0v58a64 13 0 0 1-128 0Z" />
        <path d="M106 262a64 13 0 0 0 128 0" fill="none" stroke="#7AD8F7" strokeOpacity=".7" />
        <text className="nt" x="170" y="294" textAnchor="middle">
          Dexie
        </text>
        <text className="ns" x="170" y="312" textAnchor="middle">
          IndexedDB
        </text>
        <path className="edge" d="M92 228V244C92 254 102 258 110 262" markerStart="url(#mk)" />
        <path className="edge" d="M230 262C238 258 248 254 248 244V228" markerEnd="url(#mk)" />

        <rect className="node" x="22" y="364" width="140" height="56" rx="10" />
        <text className="nt" x="92" y="388" textAnchor="middle">
          {messages['arch.capture']}
        </text>
        <text className="ns" x="92" y="406" textAnchor="middle">
          {messages['arch.captureSubShort']}
        </text>
        <rect className="node" x="178" y="364" width="140" height="56" rx="10" />
        <text className="nt" x="248" y="388" textAnchor="middle">
          {messages['arch.catalogShort']}
        </text>
        <text className="ns" x="248" y="406" textAnchor="middle">
          {messages['arch.catalogSubShort']}
        </text>
        <path className="edge" d="M92 364V350C92 340 104 334 112 330" markerEnd="url(#mk)" />
        <path className="edge soft" d="M248 364V350C248 340 236 334 228 330" markerEnd="url(#mk)" />

        <rect className="node" x="100" y="440" width="140" height="56" rx="10" />
        <text className="nt" x="170" y="464" textAnchor="middle">
          {messages['arch.backup']}
        </text>
        <text className="ns" x="170" y="482" textAnchor="middle">
          {messages['arch.backupSub']}
        </text>
        <path className="edge" d="M170 333V440" markerStart="url(#mk)" markerEnd="url(#mk)" />

        <path className="edge soft" d="M92 420V540" markerEnd="url(#mk)" />
        <rect className="node" x="22" y="540" width="140" height="54" rx="10" />
        <text className="nt" x="92" y="563" textAnchor="middle">
          OpenFoodFacts
        </text>
        <text className="ns" x="92" y="581" textAnchor="middle">
          {messages['arch.offSub']}
        </text>
      </svg>
    </div>
  );
}
