import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/Outfitly/',
    component: ComponentCreator('/Outfitly/', '88c'),
    routes: [
      {
        path: '/Outfitly/',
        component: ComponentCreator('/Outfitly/', '19b'),
        routes: [
          {
            path: '/Outfitly/',
            component: ComponentCreator('/Outfitly/', '7e6'),
            routes: [
              {
                path: '/Outfitly/architecture/',
                component: ComponentCreator('/Outfitly/architecture/', '2f0'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/Outfitly/development/',
                component: ComponentCreator('/Outfitly/development/', 'c81'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/Outfitly/',
                component: ComponentCreator('/Outfitly/', '531'),
                exact: true,
                sidebar: "docs"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
