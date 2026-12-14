import React from 'react';

const regions = {
  Peito: ['front', [[40, 35, 7, 5], [56, 35, 7, 5]]],
  Ombros: ['front', [[30, 33, 5, 6], [66, 33, 5, 6]]],
  Bíceps: ['front', [[25, 45, 4, 7], [71, 45, 4, 7]]],
  Antebraço: ['front', [[21, 60, 3, 7], [75, 60, 3, 7]]],
  Abdómen: ['front', [[48, 48, 8, 10]]],
  Adutores: ['front', [[44, 75, 3, 11], [52, 75, 3, 11]]],
  Quadríceps: ['front', [[39, 78, 4, 12], [57, 78, 4, 12]]],
  Costas: ['back', [[41, 43, 7, 12], [55, 43, 7, 12]]],
  Tríceps: ['back', [[25, 45, 4, 7], [71, 45, 4, 7]]],
  Glúteos: ['back', [[42, 63, 6, 6], [54, 63, 6, 6]]],
  'Posterior da coxa': ['back', [[39, 79, 4, 11], [57, 79, 4, 11]]],
  Gémeos: ['back', [[38, 101, 3, 8], [58, 101, 3, 8]]],
};

function BodyDiagram({ side, primary, secondary }) {
  return (
    <figure>
      <svg viewBox="14 0 68 122" width="68" height="122" aria-hidden="true">
        <circle cx="48" cy="12" r="8" className="body-outline" />
        <path className="body-outline" d="M43 21h10l2 5 10 2 6 6 9 34-7 2-9-24-4 18 2 24 2 24 2 5H54l-3-25-3-16-3 16-3 25H30l2-5 2-24 2-24-4-18-9 24-7-2 9-34 6-6 10-2z" />
        {[...primary, ...secondary].map(group => {
          const [view, points] = regions[group];
          return view === side && points.map(([cx, cy, rx, ry]) => (
            <ellipse key={group + cx} cx={cx} cy={cy} rx={rx} ry={ry}
              className={primary.includes(group) ? 'muscle-primary' : 'muscle-secondary'} />
          ));
        })}
      </svg>
      <figcaption>{side === 'front' ? 'Frente' : 'Costas'}</figcaption>
    </figure>
  );
}

export default function MuscleGroups({ exercise }) {
  const isBenchPress = exercise.grupo === 'Peito' && /bench press/i.test(exercise.nome);
  const primary = exercise.grupo === 'Pernas'
    ? (/deadlift|stiff/i.test(exercise.nome) ? ['Posterior da coxa', 'Glúteos'] : ['Quadríceps', 'Glúteos'])
    : Object.hasOwn(regions, exercise.grupo) ? [exercise.grupo] : [];
  const secondary = isBenchPress ? ['Ombros', 'Tríceps'] : [];

  return (
    <details className="muscle-groups">
      <summary>Músculos trabalhados</summary>
      {primary.length > 0 ? <>
        <div className="muscle-diagrams">
          <BodyDiagram side="front" primary={primary} secondary={secondary} />
          <BodyDiagram side="back" primary={primary} secondary={secondary} />
        </div>
        <p><span className="muscle-key muscle-primary" /> {isBenchPress ? 'Principal: Peitoral' : 'Regiões em destaque: ' + primary.join(', ')}</p>
        {isBenchPress && <p><span className="muscle-key muscle-secondary" /> Secundários: parte frontal do ombro e tríceps</p>}
      </> : <p>{exercise.grupo === 'Mobilidade'
        ? 'Exercício de mobilidade. A região varia com o movimento.'
        : 'Ainda não há um mapa muscular para este exercício.'}</p>}
    </details>
  );
}
