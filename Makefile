.PHONY: import export

SCRIPTS_ZIP := scripts.zip
SCRIPTS_DIR := scripts

export:
	rm -f $(SCRIPTS_ZIP) && zip -rj $(SCRIPTS_ZIP) $(SCRIPTS_DIR)/*.user.js

import:
	unzip -o $(SCRIPTS_ZIP) -d $(SCRIPTS_DIR)