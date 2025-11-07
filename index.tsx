
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
[{
	"resource": "/workspaces/test-/components/MapVisualization.tsx",
	"owner": "typescript",
	"code": "2307",
	"severity": 8,
	"message": "'geojson' 모듈 또는 해당 형식 선언을 찾을 수 없습니다.",
	"source": "ts",
	"startLineNumber": 2,
	"startColumn": 69,
	"endLineNumber": 2,
	"endColumn": 78,
	"origin": "extHost2"
}]