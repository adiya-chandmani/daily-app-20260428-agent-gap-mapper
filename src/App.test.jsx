import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

describe('Agent Gap Mapper', () => {
  it('renders the chosen trend and shortlist rationale', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /why this trend won/i })).toBeInTheDocument();
    expect(screen.getAllByText(/AI workflow automation \/ agent orchestration/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { name: /shortlist \+ filter/i })).toBeInTheDocument();
  });

  it('updates the JSON handoff when the user edits inputs and switches lane', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText(/workflow name/i), { target: { value: 'Admissions follow-up map' } });
    fireEvent.click(screen.getByRole('button', { name: /weekly ops brief lane/i }));

    expect(screen.getByText(/MVP goal:/i).parentElement).toHaveTextContent('solo founder');
    expect(screen.getByText(/"workflowName": "Admissions follow-up map"/i)).toBeInTheDocument();
    expect(screen.getByText(/"successMetric": "Cut manual reporting time by 90 minutes weekly"/i)).toBeInTheDocument();
  });
});
