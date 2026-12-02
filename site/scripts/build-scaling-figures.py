"""Render the essay's illustrative Matplotlib figures and social card."""

from io import BytesIO
from pathlib import Path

import matplotlib

matplotlib.use("Agg")

from matplotlib import pyplot as plt
from matplotlib import font_manager
import numpy as np
from PIL import Image, ImageDraw, ImageFont


OUTPUT = Path(__file__).resolve().parents[1] / "public" / "images"
BACKGROUND = "#0d1728"
TEXT = "#dce4f0"
MUTED = "#adbbce"
VIOLET = "#c4b3f3"
BLUE = "#9fcbdf"
PINK = "#e6b5cf"

plt.rcParams.update({
    "font.family": "DejaVu Sans",
    "font.size": 13.5,
    "mathtext.fontset": "dejavusans",
    "figure.facecolor": BACKGROUND,
    "axes.facecolor": BACKGROUND,
    "axes.edgecolor": "#596980",
    "axes.labelcolor": TEXT,
    "axes.labelpad": 10,
    "axes.spines.top": False,
    "axes.spines.right": False,
    "xtick.color": MUTED,
    "ytick.color": MUTED,
    "legend.labelcolor": TEXT,
    "legend.fontsize": 12.5,
    "legend.frameon": False,
    "grid.color": "#25344a",
    "svg.hashsalt": "more-data-is-also-scaling",
    "svg.fonttype": "path",
})


def chart(xlabel, ylabel, *, log_y=False):
    fig, ax = plt.subplots(figsize=(7.6, 4.5), layout="constrained")
    ax.set(xlabel=xlabel, ylabel=ylabel, xscale="log")
    if log_y:
        ax.set_yscale("log")
    ax.set_axisbelow(True)
    ax.grid(axis="y", which="major")
    ax.tick_params(which="both", length=0, pad=7)
    return fig, ax


def save_chart(fig, filename, title):
    path = OUTPUT / filename
    fig.savefig(path, metadata={"Title": title, "Date": None})
    lines = path.read_text(encoding="utf-8").splitlines()
    path.write_text("\n".join(line.rstrip() for line in lines) + "\n", encoding="utf-8", newline="\n")


def social_card(head_start):
    raster = BytesIO()
    head_start.savefig(raster, format="png", dpi=150)
    raster.seek(0)
    plot = Image.open(raster).convert("RGB").resize((503, 298), Image.Resampling.LANCZOS)

    image = Image.new("RGB", (1200, 630), "#081421")
    draw = ImageDraw.Draw(image)
    sans = font_manager.findfont("DejaVu Sans")
    bold = font_manager.findfont(font_manager.FontProperties(family="DejaVu Sans", weight="bold"))
    draw.text((72, 75), "YU LIU", font=ImageFont.truetype(bold, 24), fill=VIOLET)
    heading = ImageFont.truetype(bold, 60)
    draw.text((70, 157), "More data is", font=heading, fill=TEXT)
    draw.text((70, 228), "also scaling", font=heading, fill=VIOLET)
    subtitle = ImageFont.truetype(sans, 26)
    draw.text((73, 339), "Scaling laws for mature", font=subtitle, fill=MUTED)
    draw.text((73, 375), "machine learning systems", font=subtitle, fill=MUTED)
    draw.rounded_rectangle((591, 138, 1135, 475), radius=18, fill=BACKGROUND, outline="#35435d", width=2)
    image.paste(plot, (611, 157))
    draw.line((72, 524, 1135, 524), fill="#35435d", width=2)
    draw.text((73, 550), "yuliublog.com", font=ImageFont.truetype(sans, 22), fill=MUTED)
    image.save(OUTPUT / "more-data-is-also-scaling-social.png", optimize=True)


def main():
    examples = np.geomspace(1, 1000, 240)
    fig, ax = chart("Training examples relative to reference", "Gain over baseline")
    ax.plot(examples, 0.9 * examples**-0.34, color=VIOLET, linewidth=3, label="Head start")
    ax.axhline(0.25, color=BLUE, linestyle="--", linewidth=2.6, label="Lower loss floor")
    ax.set(xlim=(1, 1000), ylim=(0, 1), yticks=[0, 0.25, 0.5, 0.75, 1])
    ax.set_xticks([1, 10, 100, 1000], ["1×", "10×", "100×", "1,000×"])
    ax.legend(loc="upper right")
    save_chart(fig, "scaling-learning-curves.svg", "A head start and a lower loss floor")
    social_card(fig)
    plt.close(fig)

    data = np.geomspace(1, 100, 180)
    fig, ax = chart("Training data relative to reference", "Model size relative to reference", log_y=True)
    for exponent, color, style in ((0.5, BLUE, "--"), (1, VIOLET, "-"), (1.5, PINK, "-.")):
        ax.plot(data, data**exponent, color=color, linestyle=style, linewidth=2.8,
                label=rf"$\beta/\alpha = {exponent:g}$")
    ax.set(xlim=(1, 100), ylim=(1, 1100))
    ax.set_xticks([1, 10, 100], ["1×", "10×", "100×"])
    ax.set_yticks([1, 10, 100, 1000], ["1×", "10×", "100×", "1,000×"])
    ax.legend(loc="upper left")
    save_chart(fig, "scaling-model-size.svg", "Compute-optimal model growth under three hypothetical exponents")
    plt.close(fig)

    fraction = np.geomspace(0.01, 1, 200)
    fig, ax = chart("Share of training data retained", "Head start relative to full data")
    ax.axvline(0.1, color="#65758d", linestyle=":", linewidth=1.8)
    for beta, color, style in ((0.1, BLUE, "--"), (0.35, VIOLET, "-")):
        ax.plot(fraction, fraction**-beta, color=color, linestyle=style, linewidth=2.8,
                label=rf"$\beta = {beta:g}$")
        ax.scatter([0.1], [0.1**-beta], color=color, s=42, zorder=3)
    ax.set(xlim=(0.01, 1), ylim=(0.8, 5.2))
    ax.set_xticks([0.01, 0.03, 0.1, 0.3, 1], ["1%", "3%", "10%", "30%", "100%"])
    ax.set_yticks([1, 2, 3, 4, 5], ["1×", "2×", "3×", "4×", "5×"])
    ax.legend(loc="upper right")
    save_chart(fig, "scaling-downsampling.svg", "Downsampling magnifies the head-start term")
    plt.close(fig)


if __name__ == "__main__":
    main()
