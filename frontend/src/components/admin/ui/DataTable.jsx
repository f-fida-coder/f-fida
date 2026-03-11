import React from 'react';

const DataTable = ({ columns, data, onRowClick }) => {
  return (
 <div style = {{ overflowX: 'auto', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--color-border)', borderRadius: '8px' } }>
 <table style = {{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
 <thead style = {{ borderBottom: '1px solid var(--color-border)', backgroundColor: 'rgba(255, 255, 255, 0.02)' }}>
 <tr>
            { columns.map((col, index) => (
 <th key = { index } style = {{ padding: '1rem', fontWeight: '500', color: 'var(--text-muted)' }}>
                { col.label }
              </th>
            ))}
          </tr>
        </thead>
 <tbody>
          { data.length === 0 ? (
 <tr>
 <td colSpan = { columns.length } style = {{ padding: '3rem 1rem', textAlign: 'center', color: 'var(--text-muted)' } }>
                No records found.
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
 <tr
                key = { rowIndex }
                onClick = {() => onRowClick && onRowClick(row)}
                style = {{
                  borderBottom: '1px solid var(--color-border)',
                  cursor: onRowClick ? 'pointer' : 'default',
                  transition: 'background-color 0.15s'
 }}
                onMouseOver = {(e) => onRowClick && (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.03)')}
                onMouseOut = {(e) => onRowClick && (e.currentTarget.style.backgroundColor = 'transparent')}
 >
                { columns.map((col, colIndex) => (
 <td key = { colIndex } style = {{ padding: '1rem', color: 'var(--text-main)' }} >
                    { col.render ? col.render(row) : row[col.key] }
                  </td>
))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;

