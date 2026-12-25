from manim import *
import numpy as np

# Wide GitHub README motion graphic: restrained graphite / teal engineering identity.
config.background_color = "#071B24"
config.frame_width = 14.222
config.frame_height = 5.0
config.pixel_width = 1200
config.pixel_height = 422
config.frame_rate = 30

BG = "#071B24"
PANEL = "#0D2932"
TEAL = "#5EEAD4"
MINT = "#99F6E4"
SLATE = "#8CA3AA"
WHITE = "#E6FFFB"
GOLD = "#E0B57B"

class JCVERSAProfile(Scene):
    def construct(self):
        # Fine technical grid and quiet corner marks.
        grid = VGroup()
        for x in np.arange(-7.0, 7.1, 0.55):
            grid.add(Line([x, -2.5, 0], [x, 2.5, 0], stroke_color="#24414A", stroke_width=0.45, stroke_opacity=0.35))
        for y in np.arange(-2.25, 2.3, 0.55):
            grid.add(Line([-7.11, y, 0], [7.11, y, 0], stroke_color="#24414A", stroke_width=0.45, stroke_opacity=0.35))
        self.add(grid)

        # Left identity block.
        eyebrow = Text("INDEPENDENT BUILDER  /  JCVERSA", font="DejaVu Sans Mono", weight=MEDIUM, font_size=15, color=TEAL)
        eyebrow.move_to([-3.65, 1.42, 0]).align_to([-6.25, 0, 0], LEFT)
        title = Text("BUILDING", font="DejaVu Sans", weight=BOLD, font_size=58, color=WHITE)
        title.move_to([-3.70, 0.62, 0]).align_to(eyebrow, LEFT)
        title2 = Text("USEFUL SOFTWARE.", font="DejaVu Sans", weight=BOLD, font_size=36, color=WHITE)
        title2.next_to(title, DOWN, aligned_edge=LEFT, buff=0.06)
        subtitle = Text("Android  ·  Web  ·  Infrastructure", font="DejaVu Sans Mono", font_size=14, color=SLATE)
        subtitle.next_to(title2, DOWN, aligned_edge=LEFT, buff=0.30)
        tagline = Text("Build. Test. Refine. Ship.", font="DejaVu Sans", font_size=21, color=GOLD)
        tagline.next_to(subtitle, DOWN, aligned_edge=LEFT, buff=0.12)

        # Right-side orbital system: four actual project domains connected to a core.
        center = np.array([3.10, 0.18, 0])
        orbit = Ellipse(width=4.7, height=2.8, color="#38616A", stroke_width=1.15, stroke_opacity=0.78).move_to(center)
        orbit2 = Ellipse(width=3.55, height=2.05, color="#244A53", stroke_width=0.8, stroke_opacity=0.8).move_to(center).rotate(PI/2)
        core = Circle(radius=0.48, stroke_color=TEAL, stroke_width=2.1, fill_color="#0E3B42", fill_opacity=0.95).move_to(center)
        core_text = Text("JC", font="DejaVu Sans Mono", weight=BOLD, font_size=0.36, color=WHITE).move_to(core)
        nodes = [
            (0, "ANDROID", "#5EEAD4"),
            (PI/2, "WEB", "#99F6E4"),
            (PI, "SYSTEMS", "#E0B57B"),
            (3*PI/2, "OPEN SOURCE", "#8CA3AA"),
        ]
        node_groups = VGroup()
        for angle, label, color in nodes:
            pos = center + np.array([2.35*np.cos(angle), 1.38*np.sin(angle), 0])
            dot = Dot(pos, radius=0.075, color=color)
            ring = Circle(radius=0.16, color=color, stroke_width=1.0, stroke_opacity=0.8).move_to(pos)
            txt = Text(label, font="DejaVu Sans Mono", font_size=12, color=color)
            if angle == 0: txt.next_to(dot, RIGHT, buff=0.16)
            elif angle == PI: txt.next_to(dot, LEFT, buff=0.16)
            elif angle == PI/2: txt.next_to(dot, UP, buff=0.16)
            else: txt.next_to(dot, DOWN, buff=0.16)
            node_groups.add(VGroup(ring, dot, txt))

        # Lower metadata rail.
        rail = Line([-6.25, -1.78, 0], [6.25, -1.78, 0], color="#31535C", stroke_width=1)
        left_meta = Text("PRODUCT ENGINEERING", font="DejaVu Sans Mono", font_size=12, color=SLATE).move_to([-4.85, -2.16, 0])
        right_meta = Text("REAL PROJECTS  /  OPEN SOURCE", font="DejaVu Sans Mono", font_size=12, color=SLATE).move_to([4.55, -2.16, 0])

        # Animated terminal motif tucked between identity and orbital field.
        terminal = RoundedRectangle(corner_radius=0.10, width=2.05, height=0.68, stroke_color="#3D6870", stroke_width=1, fill_color=PANEL, fill_opacity=0.95)
        terminal.move_to([-3.80, -1.40, 0])
        terminal_label = Text("$ ship --with-purpose", font="DejaVu Sans Mono", font_size=14, color=MINT).move_to(terminal.get_center()+[-0.02, 0.03, 0])
        cursor = Rectangle(width=0.055, height=0.20, stroke_width=0, fill_color=TEAL, fill_opacity=1).next_to(terminal_label, RIGHT, buff=0.04).shift(DOWN*0.01)

        # Draw in; the motion returns to the same visual state for a clean loop.
        self.play(Create(orbit), Create(orbit2), run_time=0.9)
        self.play(FadeIn(eyebrow, shift=UP*0.12), Write(title), run_time=0.85)
        self.play(Write(title2), FadeIn(subtitle), run_time=0.65)
        self.play(FadeIn(tagline, shift=UP*0.08), FadeIn(terminal), Write(terminal_label), run_time=0.55)
        self.play(FadeIn(cursor), FadeIn(core), FadeIn(core_text), run_time=0.35)
        self.play(LaggedStart(*[FadeIn(g, scale=0.75) for g in node_groups], lag_ratio=0.12), run_time=0.8)
        self.play(Create(rail), FadeIn(left_meta), FadeIn(right_meta), run_time=0.45)

        # Soft breathing accents; finish at the same scale and opacity as they began.
        pulse = Circle(radius=0.64, color=TEAL, stroke_width=1.2, stroke_opacity=0.0).move_to(center)
        self.add(pulse)
        self.play(pulse.animate.scale(1.25).set_stroke(opacity=0.5), cursor.animate.set_opacity(0), run_time=0.45, rate_func=there_and_back)
        self.play(pulse.animate.scale(1.0).set_stroke(opacity=0.0), cursor.animate.set_opacity(1), run_time=0.45, rate_func=there_and_back)
        self.wait(0.55)
