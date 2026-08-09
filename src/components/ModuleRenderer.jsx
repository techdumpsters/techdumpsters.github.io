import TerminalWindow from './TerminalWindow';

export default function ModuleRenderer({ data, onCloseWindow }) {
  if (!data) return null;

  const renderInnerContent = () => {
    if (data.items) {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          {data.items.map((item, idx) => (
            <div key={idx} className="p-3 bg-purple/20 rounded border border-purple/30">
              <span className={`font-bold block ${item.highlight === 'pink' ? 'text-pink' : 'text-turquoise'}`}>
                {item.name}
              </span>
              <span className="text-xs text-slate-400">{item.tech}</span>
            </div>
          ))}
        </div>
      );
    }

    if (data.details) {
      return (
        <div className="space-y-2 text-sm text-slate-300">
          {data.details.map((item, idx) => (
            <p key={idx}>
              {item.label}: <span className={item.color}>{item.val}</span>
            </p>
          ))}
        </div>
      );
    }

    return (
      <p className="text-slate-300 leading-relaxed text-sm sm:text-base font-sans">
        {data.content}
      </p>
    );
  };

  if (data.type === 'window') {
    return (
      <TerminalWindow
        title={data.windowTitle}
        command={data.command}
        onClose={onCloseWindow}
      >
        <h2 className="text-2xl font-bold text-turquoise mb-4">{data.title}</h2>
        {renderInnerContent()}
      </TerminalWindow>
    );
  }

  return (
    <div className="p-6 bg-slate-950/80 border border-purple/40 rounded-xl space-y-4 max-w-3xl mx-auto">
      <div className="text-xs text-pink">$ {data.command}</div>
      <h2 className="text-2xl font-bold text-turquoise">{data.title}</h2>
      {renderInnerContent()}
    </div>
  );
}