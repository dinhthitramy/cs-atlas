"""Build the offline curriculum and study guide from the module files in this directory."""
import csv
import json
import re
from pathlib import Path

here = Path(__file__).resolve().parent
root = here.parent
modules = []
for file in ("foundation", "core", "applied"):
    modules.extend(json.loads((here / (file + ".json")).read_text()))
stages = ["Foundation", "Core", "Applied", "Advanced"]
# Stage, prerequisites, estimated study hours (A/B), difficulty, short module title
meta = [
    (0, [], [10, 4], "Introductory", "Computers & Information"),
    (0, [1], [32, 8], "Introductory", "Problem Solving & Programming"),
    (0, [2], [40, 24], "Intermediate", "Math for Computer Science"),
    (1, [2, 3], [48, 32], "Intermediate", "Data Structures & Algorithms"),
    (1, [1, 2], [40, 32], "Intermediate", "Architecture & Operating Systems"),
    (1, [5], [30, 24], "Intermediate", "Networks & the Internet"),
    (1, [4], [32, 28], "Intermediate", "Databases"),
    (2, [6, 7], [48, 36], "Intermediate", "Software Engineering"),
    (2, [5, 6, 8], [36, 30], "Challenging", "Infrastructure & Cloud"),
    (3, [4], [48, 60], "Advanced", "Choose a Specialty")
]
assert [m["id"] for m in modules] == list(range(1, 11))
for m, (stage, deps, hours, level, label) in zip(modules, meta):
    m.update(stage=stage, deps=deps, hours=hours, level=level, label=label)
    assert all(d < m["id"] for d in deps)
modules[-1]["branchPrep"] = (
    "Choose a specialty after M04. For web or mobile, complete M08. For distributed backend systems, "
    "complete M06 through M09. Data engineering uses M02 and M07. Data science and machine learning "
    "use M03 and data cleaning skills from M07. For LLMs and RAG, review vectors in M03, queries in M07, "
    "and APIs in M08. Cybersecurity builds on M05, M06, and M08. MILP and LNS research uses M03 and M04. "
    "Add M09 if you need to deploy a service."
)
guide = [
    '# CS Atlas · Learning Guide',
    'Open `index.html` to choose a track and keep a record of your progress in this browser.',
    """**Beginner.** Work through M01–M09, then try one specialty in M10. Build a task manager as you go. Start with a command-line program. Add storage, an API, and tests, then deploy the app. By the end, trace one request from the browser across the network to a running process, a database, and the device storing the data.

**Self-study & Mastery.** Try each module's assessment before reading. Use an existing project or a new solution as evidence. If you can reproduce the result, explain your choices, and teach the idea with a different example, select “Mastered” and move on. If one part needs work, select “Needs review” and use the notes and lab for that part. You can use C++, Java, or Python for the analysis. The hours shown are estimates for the full module. Skip work you can already demonstrate.

**How to study a module**

1. **Recall.** Answer the quiz from memory.
2. **Understand.** Draw the model from the Knowledge Notes. Predict what will happen before you run the example.
3. **Implement.** Do the exercise. Save the inputs, the commands you ran, and the outputs.
4. **Explain.** Use your model to explain a surprising result.
5. **Teach.** Use the slides and activity to help a beginner do the task. Check the answer together. Try a different input to see whether they can apply the idea on their own.""",
    'After choosing a specialty, find related courses in the [OSSU Computer Science curriculum](https://cs.ossu.dev/).',
    '## Prerequisite map',
    'Each arrow goes from an earlier module to one that uses what you learned there. You can study branches in parallel once you meet their prerequisites. The M10 time estimate covers one specialty.'
]
english_modules = modules
vi_source = json.loads((here / "vi.json").read_text())
assert [m["id"] for m in vi_source] == [m["id"] for m in english_modules]
levels_vi = {"Introductory": "Nhập môn", "Intermediate": "Trung bình", "Challenging": "Khá khó", "Advanced": "Nâng cao"}
vietnamese_modules = []
for original, translation in zip(english_modules, vi_source):
    module = {**original, **translation, "level": levels_vi[original["level"]]}
    for field in ("topics", "notes", "teaching", "resources"):
        assert len(original[field]) == len(translation[field]), (original["id"], field)
    module["resources"] = [[label, resource[1]] for label, resource in zip(translation["resources"], original["resources"])]
    vietnamese_modules.append(module)
vietnamese_modules[-1]["branchPrep"] = (
    "Sau M04, chọn một nhánh. Web và di động cần M08. Backend phân tán cần M06–M09. "
    "Kỹ thuật dữ liệu dùng M02 và M07. Khoa học dữ liệu và máy học cần M03 và kỹ năng xử lý dữ liệu ở M07. "
    "Với LLM và RAG, ôn vector ở M03, truy vấn ở M07 và API ở M08. An ninh mạng cần M05, M06 và M08. "
    "Nghiên cứu MILP và LNS dùng M03 và M04. Học thêm M09 nếu cần triển khai dịch vụ."
)
intro_vi = [
    "# CS Atlas · Cẩm nang học tập",
    "Mở `index.html` để chọn lộ trình và lưu tiến độ trong trình duyệt.",
    "**Người mới.** Học M01–M09 rồi thử một nhánh ở M10. Xây chương trình quản lý công việc từ dòng lệnh, thêm lưu trữ, API, kiểm thử rồi triển khai. Cuối lộ trình, hãy lần theo một yêu cầu từ trình duyệt qua mạng đến tiến trình, cơ sở dữ liệu và thiết bị lưu trữ.",
    "**Tự học chuyên sâu.** Làm bài đánh giá trước. Nếu bạn tái tạo được kết quả, giải thích quyết định và dạy lại với ví dụ mới, chọn “Đã thành thạo”. Nếu còn thiếu một phần, chọn “Cần ôn tập” và làm bài tương ứng. Có thể dùng C++, Java hoặc Python cho phần phân tích. Số giờ là ước tính cho toàn module.",
    "**Chu trình học**\n\n1. **Nhớ lại.** Trả lời quiz từ trí nhớ.\n2. **Hiểu.** Vẽ mô hình theo ghi chú và dự đoán kết quả.\n3. **Thực hiện.** Làm bài, lưu đầu vào, lệnh và đầu ra.\n4. **Giải thích.** Dùng mô hình giải thích một kết quả bất ngờ.\n5. **Dạy lại.** Hướng dẫn một người mới thực hành rồi đổi đầu vào để kiểm tra khả năng vận dụng.",
    "Tra các môn theo chuyên ngành trong [chương trình khoa học máy tính OSSU](https://cs.ossu.dev/).",
    "## Bản đồ tiên quyết",
    "Mũi tên đi từ module tiên quyết sang module sử dụng kiến thức đó. Có thể học song song các nhánh đã đủ điều kiện. Thời lượng M10 tính cho một nhánh."
]

with (here / "abbreviations.tsv").open(encoding="utf-8") as source:
    abbreviations = {row["term"]: row for row in csv.DictReader(source, delimiter="\t")}


def explain_abbreviations(records, language):
    """Introduce terms in each independent module, preserving code, titles and link destinations."""
    words = sorted(abbreviations, key=len, reverse=True)
    pattern = re.compile(r"(?<![\w-])(" + "|".join(map(re.escape, words)) + r")(s?)(?![\w-])")
    for module in records:
        seen = set()
        def annotate(paragraph):
            def expand(match):
                term = match[1]
                if term in seen:
                    return match[0]
                seen.add(term)
                entry = abbreviations[term]
                # If the author already spelled it out, keep their wording.
                long_name = entry["full_name"]
                if long_name.casefold() in paragraph.casefold():
                    return match[0]
                return f'{match[0]} ({long_name} — {entry[language]})'
            return pattern.sub(expand, paragraph)
        for field in ("objective", "branchPrep", "topics", "notes", "exercise", "project",
                      "mastery", "outcome", "assessment", "teaching"):
            if field not in module:
                continue
            value = module[field]
            module[field] = [annotate(item) for item in value] if isinstance(value, list) else annotate(value)
        module["resources"] = [[annotate(label), url] for label, url in module["resources"]]
        module["abbreviations"] = [
            f'{term} · {abbreviations[term]["full_name"]} — {abbreviations[term][language]}'
            for term in sorted(seen)
        ]


explain_abbreviations(english_modules, "en")
explain_abbreviations(vietnamese_modules, "vi")

hardware_lessons = [
    ("01-bo-mach-chu", "Motherboard", "Bo mạch chủ"),
    ("02-cpu", "Central processing unit (CPU)", "Bộ xử lý trung tâm (CPU)"),
    ("03-ram", "Random access memory (RAM)", "Bộ nhớ làm việc (RAM)"),
    ("04-ssd", "Solid-state drive (SSD)", "Ổ lưu trữ thể rắn (SSD)"),
    ("05-gpu", "Graphics processing unit (GPU)", "Bộ xử lý đồ họa (GPU)"),
    ("06-bo-nguon", "Power supply unit (PSU)", "Bộ nguồn (PSU)"),
]

def write_guide(modules, intro, vi):
    def tr(en, vn):
        return vn if vi else en

    def linked_modules(ids):
        return ", ".join(f'M{i:02} {modules[i-1]["label"]}' for i in ids)

    def bullets(items):
        return "\n".join("- " + item for item in items)

    sections = list(intro)
    sections.insert(1, tr(
        "CS = Computer Science. IT = Information Technology. Module codes M01–M10 identify the ten modules. API = Application Programming Interface, a way for programs to call each other. OSSU = Open Source Society University, an open curriculum.",
        "CS là Computer Science (khoa học máy tính). IT là Information Technology (công nghệ thông tin, viết tắt tiếng Việt là CNTT). M01–M10 là mã của mười module. API là Application Programming Interface, giao diện để chương trình gọi chức năng của nhau. OSSU là Open Source Society University, dự án tổng hợp học liệu mở."
    ))
    sections.insert(1, "[English](LEARNING_GUIDE.md) · [Tiếng Việt](LEARNING_GUIDE.vi.md)")
    stage_names = ["Nền tảng", "Cốt lõi", "Ứng dụng", "Chuyên sâu"] if vi else stages
    for stage, name in enumerate(stage_names):
        rows = [f'M{m["id"]:02} {m["label"]} · {linked_modules(m["deps"]) or tr("Start here", "Bắt đầu tại đây")}'
                for m in modules if m["stage"] == stage]
        sections.extend([f"**{name}**", bullets(rows)])
    for m in modules:
        next_ids = [other["id"] for other in modules if m["id"] in other["deps"]]
        next_step = linked_modules(next_ids)
        if not next_step:
            if m["id"] == 9:
                next_step = tr("Use your deployment environment for your M10 project.", "Dùng môi trường triển khai cho dự án M10.")
            else:
                next_step = tr("Finish a project in one specialty. Publish a report that others can reproduce and teach a hands-on session.", "Hoàn thiện dự án chuyên sâu, công bố báo cáo tái lập và dạy lại một buổi thực hành.")
        hours = tr("hours", "giờ")
        sections.extend([
            f'## M{m["id"]:02} · {m["title"]}',
            f'{stage_names[m["stage"]]} · {m["level"]} · {tr("Beginner", "Người mới")} {m["hours"][0]} {hours} · {tr("Self-study", "Tự học")} {m["hours"][1]} {hours}',
        ])
        fields = [
            (tr("Learning Objectives", "Mục tiêu học tập"), m["objective"]),
            (tr("Prerequisites", "Kiến thức tiên quyết"), linked_modules(m["deps"]) or tr("You can start here.", "Có thể bắt đầu ngay.")),
            (tr("Topics", "Chủ đề"), bullets(m["topics"])),
            (tr("Knowledge Notes", "Ghi chú kiến thức"), "\n\n".join(m["notes"])),
            (tr("Learning Resources", "Học liệu"), bullets([f"[{label}]({url})" for label, url in m["resources"]])),
            (tr("Practical Exercises", "Bài thực hành"), m["exercise"]),
            (tr("Projects", "Dự án"), m["project"] + "\n\n**" + tr("Self-study & Mastery", "Tự học chuyên sâu") + "**\n\n" + m["mastery"]),
            (tr("Expected Outcomes", "Năng lực đầu ra"), m["outcome"]),
            (tr("Assessment", "Tự đánh giá"), m["assessment"]),
            (tr("Teaching Materials", "Học liệu giảng dạy"), bullets(m["teaching"])),
            (tr("Next Steps", "Bước tiếp theo"), next_step),
        ]
        if m["abbreviations"]:
            fields.append((tr("Abbreviations in this module", "Chữ viết tắt trong module"), bullets(m["abbreviations"])))
        for heading, content in fields:
            sections.extend(["### " + heading, content])
            if m["id"] == 1 and heading == tr("Teaching Materials", "Học liệu giảng dạy"):
                sections.append(tr(
                    "Start with [00 · Meet the parts of a computer](lessons/M01/00-tong-quan-linh-kien.pptx). Follow a sentence from keyboard to screen and storage. Then take the Beginner lessons in order or choose a Mastery lesson to explore one part. Each PowerPoint is in Vietnamese and includes 60 minutes of instruction and 30 minutes of practice.",
                    "Bắt đầu với [00 · Làm quen với các bộ phận máy tính](lessons/M01/00-tong-quan-linh-kien.pptx). Theo dõi một dòng chữ từ bàn phím lên màn hình rồi xuống ổ lưu trữ. Sau đó học cột Người mới theo thứ tự, hoặc chọn bài Chuyên sâu về phần muốn tìm hiểu kỹ. Mỗi file PowerPoint bằng tiếng Việt có 60 phút học và 30 phút thực hành."
                ))
                script = tr("Script and worked answers", "Lời giảng và lời giải")
                suffix = ".html" if vi else ".en.html"
                sections.append(f"[{script} · 00](lessons/M01/00-tong-quan-linh-kien{suffix}) · "
                                + tr("[Download all 13 scripts in both languages](lessons/M01-scripts-en-vi.zip)", "[Tải cả 13 lời giảng song ngữ](lessons/M01-scripts-en-vi.zip)"))
                header = tr("| Part | Beginner | Mastery |", "| Linh kiện | Người mới | Chuyên sâu |")
                rows = [header, "|---|---|---|"]
                for slug, en_name, vi_name in hardware_lessons:
                    rows.append(f"| {tr(en_name, vi_name)} | [PowerPoint](lessons/M01/beginner/{slug}.pptx) · [{script}](lessons/M01/beginner/{slug}{suffix}) | [PowerPoint](lessons/M01/mastery/{slug}.pptx) · [{script}](lessons/M01/mastery/{slug}{suffix}) |")
                sections.append("\n".join(rows))
            if heading == tr("Prerequisites", "Kiến thức tiên quyết") and "branchPrep" in m:
                sections.append(m["branchPrep"])
    filename = "LEARNING_GUIDE.vi.md" if vi else "LEARNING_GUIDE.md"
    (root / filename).write_text("\n\n".join(sections) + "\n")

write_guide(english_modules, guide, False)
write_guide(vietnamese_modules, intro_vi, True)
catalog = {"en": english_modules, "vi": vietnamese_modules}
(root / "curriculum.js").write_text("const curriculumByLanguage = " + json.dumps(catalog, ensure_ascii=False, indent=2) + ";\n"
    + "const hardwareLessons = " + json.dumps(hardware_lessons, ensure_ascii=False, indent=2) + ";\n")
