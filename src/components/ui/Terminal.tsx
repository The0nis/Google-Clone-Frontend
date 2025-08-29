import { Terminal } from '@xterm/xterm';
import '@xterm/xterm/css/xterm.css';
import React, { useEffect, useRef } from 'react';

const TerminalComponent: React.FC<{ visible?: boolean }> = ({ visible = true }) => {
  const terminalRef = useRef<HTMLDivElement>(null);
  const xtermRef = useRef<Terminal | null>(null);

  // Helper to print prompt
  const printPrompt = () => {
    xtermRef.current?.write('\r\n$ ');
  };

  // Custom command handlers
  const handleCustomCommand = async (input: string, term: Terminal) => {
    const [cmd, ...args] = input.trim().split(/\s+/);
    if (cmd === 'movefile') {
      // movefile <username> <fileId> <targetFolderName>
      if (args.length < 3) {
        term.writeln('Usage: movefile <username> <fileId> <targetFolderName>');
        return true;
      }
      const [username, fileId, ...folderParts] = args;
      const targetFolderName = folderParts.join(' ');
      try {
        const res = await fetch(`http://localhost:8080/api/files/${username}/move/${fileId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ targetFolderName }),
        });
        const data = await res.json();
        term.writeln(JSON.stringify(data));
      } catch (e: any) {
        term.writeln(`[error] ${e?.message || 'Unknown error'}`);
      }
      return true;
    } else if (cmd === 'renamefile') {
      // renamefile <username> <fileId> <newName>
      if (args.length < 3) {
        term.writeln('Usage: renamefile <username> <fileId> <newName>');
        return true;
      }
      const [username, fileId, ...nameParts] = args;
      const newName = nameParts.join(' ');
      try {
        const res = await fetch(`http://localhost:8080/api/files/${username}/rename/${fileId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ newName }),
        });
        const data = await res.json();
        term.writeln(JSON.stringify(data));
      } catch (e: any) {
        term.writeln(`[error] ${e?.message || 'Unknown error'}`);
      }
      return true;
    } else if (cmd === 'sharefile') {
      // sharefile <username> <fileId> <commaSeparatedUsernames>
      if (args.length < 3) {
        term.writeln('Usage: sharefile <username> <fileId> <commaSeparatedUsernames>');
        return true;
      }
      const [username, fileId, usernames] = args;
      try {
        const res = await fetch(`http://localhost:8080/api/files/${username}/share/${fileId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ usernames: usernames.split(',') }),
        });
        const data = await res.json();
        term.writeln(JSON.stringify(data));
      } catch (e: any) {
        term.writeln(`[error] ${e?.message || 'Unknown error'}`);
      }
      return true;
    }
    return false; // Not a custom command
  };

  useEffect(() => {
    if (terminalRef.current && !xtermRef.current) {
      const term = new Terminal({
        cursorBlink: true,
        fontSize: 14,
        theme: {
          background: '#1e1e1e',
        },
      });
      term.open(terminalRef.current);
      term.writeln('Welcome to the Web Shell! Press Enter to start executing commands.');
      printPrompt();
      xtermRef.current = term;
      let command = '';
      term.onKey(async ({ key, domEvent }) => {
        if (domEvent.key === 'Enter') {
          if (command.trim().length === 0) {
            printPrompt();
            command = '';
            return;
          }
          term.writeln('');
          // Try custom commands first
          const handled = await handleCustomCommand(command, term);
          if (!handled) {
            // Fallback: send to backend shell
            try {
              const response = await fetch('http://localhost:8080/api/shell/execute', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ command }),
              });
              if (!response.ok) {
                const errorText = await response.text();
                term.writeln(`[error] ${errorText}`);
              } else {
                const data = await response.json();
                if (data.output) {
                  term.writeln(data.output.replace(/\n/g, '\r\n'));
                }
                term.writeln(`[exit code: ${data.exitCode}]`);
              }
            } catch (err: any) {
              term.writeln(`[error] ${err?.message || 'Unknown error'}`);
            }
          }
          command = '';
          printPrompt();
        } else if (domEvent.key === 'Backspace') {
          if (command.length > 0) {
            command = command.slice(0, -1);
            term.write('\b \b');
          }
        } else if (domEvent.key.length === 1) {
          command += domEvent.key;
          term.write(key);
        }
      });
    }
    return () => {
      xtermRef.current?.dispose();
      xtermRef.current = null;
    };
    // eslint-disable-next-line
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={terminalRef}
      style={{ width: '100%', height: '400px', background: '#1e1e1e', borderRadius: 8 }}
    />
  );
};

export default TerminalComponent;
