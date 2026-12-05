.PHONY: import export

SCRIPTS_ZIP := scripts.zip
SCRIPTS_DIR := scripts

export:
	rm -f $(SCRIPTS_ZIP) && zip -r $(SCRIPTS_ZIP) $(SCRIPTS_DIR)/

import:
	unzip -o $(SCRIPTS_ZIP) -d $(SCRIPTS_DIR)/