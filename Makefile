.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1941 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1941 demo
grafico:
	./bin/ara1941 grafico assets/grafico.svg
serve:
	./bin/ara1941 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1941 grafico /tmp/ara1941-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1941-grafico-check.svg
	./bin/ara1941 demo > /dev/null
	./bin/ara1941 box exemplo/box.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
