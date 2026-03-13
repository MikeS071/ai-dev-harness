package interfaces

import "context"

type WorkerAdapter interface {
	Name() string
	Start(context.Context) error
	Stop(context.Context) error
}
