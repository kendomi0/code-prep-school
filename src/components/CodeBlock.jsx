import { Light as SyntaxHighlighter } from 'react-syntax-highlighter';
import python from 'react-syntax-highlighter/dist/esm/languages/hljs/python';
import irBlack from 'react-syntax-highlighter/dist/esm/styles/hljs/ir-black';

SyntaxHighlighter.registerLanguage('python', python);

export function CodeBlock({children, width="auto", height="auto", lineHeight="inherit"}) {
    return (
        <SyntaxHighlighter language="python" style={irBlack} customStyle={{width: width, height: height, lineHeight: lineHeight}}>
            {children}
        </SyntaxHighlighter>
    )
}