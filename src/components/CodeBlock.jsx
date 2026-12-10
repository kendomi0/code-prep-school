import { Light as SyntaxHighlighter } from 'react-syntax-highlighter';
import python from 'react-syntax-highlighter/dist/esm/languages/hljs/python';
import irBlack from 'react-syntax-highlighter/dist/esm/styles/hljs/ir-black';

SyntaxHighlighter.registerLanguage('python', python);

export function CodeBlock({children}) {
    return (
        <SyntaxHighlighter language="python" style={irBlack}>
            {children}
        </SyntaxHighlighter>
    )
}