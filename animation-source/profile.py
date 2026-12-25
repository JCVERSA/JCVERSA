from manim import *
import numpy as np

# JCVERSA — compact GitHub profile banner.
# A fixed editorial layout with a genuinely seamless six-second motion loop.
config.background_color = "#061A20"
config.frame_width = 14.222
config.frame_height = 4.85
config.pixel_width = 1200
config.pixel_height = 410
config.frame_rate = 30

BG = "#061A20"
GRID = "#12323A"
TEAL = "#82D9CC"
TEAL_BRIGHT = "#A2F3E7"
MUTED = "#8BA5AA"
WHITE = "#E9F5F3"
GOLD = "#D9BD8E"
PANEL = "#0B252C"


class JCVERSAProfile(Scene):
    def construct(self):
        self.camera.background_color = BG

        # Low-contrast technical grid: texture, not a competing visual element.
        grid = VGroup()
        for x in np.arange(-6.9, 7.0, 0.72):
            grid.add(Line(
                [x, -2.42, 0], [x, 2.42, 0],
                stroke_color=GRID, stroke_width=0.55, stroke_opacity=0.22
            ))
        for y in np.arange(-2.2, 2.3, 0.60):
            grid.add(Line(
                [-7.11, y, 0], [7.11, y, 0],
                stroke_color=GRID, stroke_width=0.55, stroke_opacity=0.22
            ))

        # LEFT — typography aligned to one consistent edge.
        left_edge = -6.0
        eyebrow = Text(
            "INDEPENDENT BUILDER   /   JCVERSA",
            font="DejaVu Sans Mono", font_size=15,
            color=TEAL, weight=MEDIUM
        )
        eyebrow.move_to([left_edge + eyebrow.width / 2, 1.27, 0])

        title = Text(
            "BUILDING", font="DejaVu Sans",
            font_size=59, weight=HEAVY, color=WHITE
        )
        title.move_to([left_edge + title.width / 2, 0.48, 0])

        title_second = Text(
            "USEFUL SOFTWARE.", font="DejaVu Sans",
            font_size=38, weight=HEAVY, color=WHITE
        )
        title_second.move_to([
            left_edge + title_second.width / 2,
            title.get_bottom()[1] - 0.02 - title_second.height / 2,
            0
        ])

        domains = Text(
            "Android  ·  Web  ·  Infrastructure",
            font="DejaVu Sans Mono", font_size=14, color=MUTED
        )
        domains.move_to([left_edge + domains.width / 2, -0.68, 0])

        tagline = Text(
            "Build. Test. Refine. Ship.",
            font="DejaVu Sans", font_size=21, color=GOLD
        )
        tagline.move_to([left_edge + tagline.width / 2, -0.99, 0])

        # Terminal command is a single text object, preserving the intended space.
        terminal = RoundedRectangle(
            width=2.05, height=0.63, corner_radius=0.10,
            stroke_color="#34545B", stroke_width=1.0,
            fill_color=PANEL, fill_opacity=0.88
        )
        terminal.move_to([-3.93, -1.62, 0])
        command_line = Text(
            "$ ship --with-purpose",
            font="DejaVu Sans Mono", font_size=14, color=TEAL_BRIGHT
        )
        command_line.move_to(terminal.get_center())
        cursor = Rectangle(
            width=0.035, height=0.17, stroke_width=0,
            fill_color=TEAL_BRIGHT, fill_opacity=1
        )
        cursor.next_to(command_line, RIGHT, buff=0.045)
        cursor.align_to(command_line, DOWN).shift(UP * 0.015)

        # RIGHT — two thin ellipses and a single teal center ring.
        orbit_center = np.array([3.48, 0.02, 0])
        orbit_horizontal = Ellipse(
            width=4.48, height=2.12,
            stroke_color="#36515A", stroke_width=1.0,
            stroke_opacity=0.72
        ).move_to(orbit_center)
        orbit_vertical = Ellipse(
            width=2.05, height=3.35,
            stroke_color="#29434B", stroke_width=0.95,
            stroke_opacity=0.66
        ).move_to(orbit_center)
        core = Circle(
            radius=0.46, stroke_color=TEAL,
            stroke_width=1.65, fill_color="#0B3035",
            fill_opacity=0.56
        ).move_to(orbit_center)

        # Invisible path drives one particle around the horizontal orbit.
        orbit_path = Ellipse(
            width=4.48, height=2.12, stroke_opacity=0
        ).move_to(orbit_center)
        orbit_progress = ValueTracker(0)
        satellite = Dot(radius=0.035, color=TEAL_BRIGHT)
        satellite.add_updater(
            lambda mob: mob.move_to(
                orbit_path.point_from_proportion(orbit_progress.get_value() % 1)
            )
        )

        # A low-amplitude halo breathes twice in the six-second cycle.
        halo = Circle(
            radius=0.53, stroke_color=TEAL_BRIGHT,
            stroke_width=0.7, stroke_opacity=0.0
        ).move_to(orbit_center)
        halo.add_updater(
            lambda mob: mob.set_stroke(
                opacity=0.10 + 0.08 * (
                    0.5 + 0.5 * np.sin(TAU * self.time / 3.0)
                )
            )
        )

        # Cursor blinks exactly 12 times over six seconds: phase matches at the seam.
        cursor.add_updater(
            lambda mob: mob.set_opacity(
                1 if int(self.time * 2) % 2 == 0 else 0
            )
        )

        # All content is present from frame one; no fade-to-blank at the loop seam.
        self.add(
            grid, eyebrow, title, title_second, domains, tagline,
            terminal, command_line, cursor,
            orbit_horizontal, orbit_vertical, core, halo, satellite
        )

        # One full orbit, linear timing, same initial/final phase.
        self.play(
            orbit_progress.animate.set_value(1),
            run_time=6.0,
            rate_func=linear
        )

        satellite.clear_updaters()
        halo.clear_updaters()
        cursor.clear_updaters()
