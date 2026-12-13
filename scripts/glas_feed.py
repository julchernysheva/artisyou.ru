"""Extract public three-line poems only. Fail closed if Telegram changes markup."""
import json
from html.parser import HTMLParser
import re
import sys


class Feed(HTMLParser):
    def __init__(self):
        super().__init__()
        self.posts = {}
        self.post = None
        self.depth = 0

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        classes = attrs.get("class", "").split()
        if "data-post" in attrs:
            match = re.fullmatch(r"bogobot_updates/([0-9]+)", attrs["data-post"])
            self.post = int(match[1]) if match and "service_message" not in classes else None
            self.depth = 0
        if self.depth:
            if tag == "br":
                self.parts.append("\n")
            elif tag == "div":
                self.depth += 1
        elif self.post and tag == "div" and "js-message_text" in classes:
            self.depth = 1
            self.parts = []

    def handle_data(self, data):
        if self.depth:
            self.parts.append(data)

    def handle_endtag(self, tag):
        if self.depth and tag == "div":
            self.depth -= 1
            if not self.depth:
                poem = "".join(self.parts).strip()
                lines = poem.splitlines()
                if len(lines) == 3 and all(line.strip() for line in lines) and len(poem) <= 500:
                    self.posts[self.post] = poem


parser = Feed()
parser.feed(sys.stdin.buffer.read().decode("utf-8"))
parser.close()
if not parser.posts:
    sys.exit("No public poems found, retaining previous feed")
print(json.dumps([{"id": key, "text": parser.posts[key]}
                  for key in sorted(parser.posts, reverse=True)[:12]], ensure_ascii=False, indent=2))
