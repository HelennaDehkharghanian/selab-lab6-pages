import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {it,expect} from 'vitest';
import {Stage,Circuit} from './main.jsx';
it('opens a stage and shows its explanation',()=>{
  expect(renderToStaticMarkup(<Stage title="آزمون" text="توضیح" number={1} selected/>)).toContain('توضیح');
  expect(renderToStaticMarkup(<Stage title="آزمون" text="توضیح" number={1}/>)).not.toContain('توضیح');
});
it('draws the three backend instances and highlights just one',()=>{
  const svg=renderToStaticMarkup(<Circuit stage={2}/>);
  expect(svg.match(/width="78"/g)).toHaveLength(3);
  expect(svg.match(/fill="#ffb98f"/g)).toHaveLength(2);
});
