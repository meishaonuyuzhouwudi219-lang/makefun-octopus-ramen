"""Copy the bounty entry image next to this script into /output/entry.png."""

from pathlib import Path
import shutil


def main() -> None:
    script_dir = Path(__file__).resolve().parent
    src = script_dir / "entry.png"
    if not src.is_file():
        raise FileNotFoundError(f"Expected entry image at {src}")

    out_dir = Path("/output")
    out_dir.mkdir(parents=True, exist_ok=True)

    dst = out_dir / "entry.png"
    if dst.exists() and src.samefile(dst):
        return
    shutil.copyfile(src, dst)


if __name__ == "__main__":
    main()
