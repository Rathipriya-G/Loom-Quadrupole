# Simplified Physics Model

This project uses an intentionally approachable 2D model inspired by quadrupole focusing. It is a game simulation, not a scientific field solver.

## Four-pole array

Four electrode values are stored as positive or negative polarity. The field response is evaluated relative to the four cardinal electrode directions. Alternating the field reverses all four polarities and changes the displayed phase.

## Ion motion

Each ion advances along a piecewise-linear centerline through the winding tube. A small lateral offset represents deflection from the centerline. The selected node and current field state contribute a steering response, while damping limits excessive oscillation.

## Failure and delivery

An ion is lost if its lateral offset exceeds the tube tolerance. In Level 2, a collision with a moving warp thread also removes the ion. Reaching the end of the path increments the delivered counter and routes the ion to the currently selected chute.

The equations are tuned for readable gameplay and should not be interpreted as physical units or a validated quadrupole simulation.
