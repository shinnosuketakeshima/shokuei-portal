import { useState } from 'react';
import { Copy, Check, Monitor, Apple } from 'lucide-react';

const WIN_PATH = '\\\\210.151.84.62\\common';
const MAC_PATH = 'smb://210.151.84.62/common';

function CopyBox({ label, value }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('コピーしてください', value);
    }
  };

  return (
    <div>
      <p className="text-xs font-medium text-slate-500 mb-1">{label}</p>
      <div className="flex items-stretch gap-2">
        <code className="flex-1 bg-slate-100 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 break-all">{value}</code>
        <button
          onClick={handleCopy}
          className="shrink-0 flex items-center gap-1.5 px-3 rounded-lg bg-blue-900 text-white text-sm font-medium hover:bg-blue-800 transition-colors"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'コピー済み' : 'コピー'}
        </button>
      </div>
    </div>
  );
}

export default function FileServerPage() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4">
        <h3 className="text-lg font-bold text-slate-800">接続先</h3>
        <CopyBox label="Windows（ネットワークパス）" value={WIN_PATH} />
        <CopyBox label="Mac（サーバアドレス）" value={MAC_PATH} />
        <p className="text-sm text-slate-600 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
          接続時に求められるユーザー名・パスワードは、学科内で配布されている資料でご確認ください。
          セキュリティのため、このページには掲載していません。
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-3">
          <Monitor className="w-5 h-5 text-blue-700" /> Windows での接続手順
        </h3>
        <ol className="list-decimal list-inside space-y-2 text-sm text-slate-700">
          <li>エクスプローラーを開く（<kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded text-xs">Win</kbd> + <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded text-xs">E</kbd>）。</li>
          <li>上部のアドレス欄に上の Windows 用パスを貼り付けて Enter。</li>
          <li>資格情報の入力画面が出たら、ユーザー名とパスワードを入力（「資格情報を記憶する」にチェックすると次回から省略可）。</li>
        </ol>
        <p className="text-xs font-medium text-slate-500 mt-4 mb-1">常時使う場合：ネットワークドライブの割り当て</p>
        <ol className="list-decimal list-inside space-y-1 text-sm text-slate-700">
          <li>「PC」を右クリック →「ネットワークドライブの割り当て」。</li>
          <li>ドライブ文字を選び、フォルダーに上のパスを入力。</li>
          <li>「ログオン時に再接続する」にチェックして完了。</li>
        </ol>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-3">
          <Apple className="w-5 h-5 text-slate-700" /> Mac での接続手順
        </h3>
        <ol className="list-decimal list-inside space-y-2 text-sm text-slate-700">
          <li>Finder を開き、メニューの「移動」→「サーバへ接続」を選ぶ（<kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded text-xs">⌘</kbd> + <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded text-xs">K</kbd>）。</li>
          <li>サーバアドレス欄に上の Mac 用アドレスを貼り付けて「接続」。</li>
          <li>ユーザー名とパスワードを入力して「接続」。</li>
        </ol>
      </div>
    </div>
  );
}
